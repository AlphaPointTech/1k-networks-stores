import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import styled from "styled-components";
import { ValidatorForm, TextValidator } from "react-material-ui-form-validator";
import MuiPhoneInput from "material-ui-phone-number";
import axios from "axios";
import {
  Toolbar,
  Button,
  AppBar,
  Dialog,
  DialogTitle,
  DialogContent,
  IconButton,
  TextField,
  Snackbar,
  DialogContentText,
} from "@material-ui/core";
import SendIcon from "@material-ui/icons/Send";
import CloseIcon from "@material-ui/icons/Close";
// - Images
import Logo from "../../assets/images/Logo";

const NAVIGATION_LINKS = [
  {
    name: "Home",
    link: "home",
  },
  {
    name: "Testimonials",
    link: "testimonials",
  },
];

const Header = ({ goTo }) => {
  const [headerBG, setHeaderBG] = useState("transparent");
  const [linkColor, setLinkColor] = useState("#fff");
  const [isSnackbarOpen, setIsSnackbarOpen] = React.useState(false);
  const [isErrorSnackbarOpen, setIsErrorSnackbarOpen] = React.useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    message: "",
    email: "",
  });

  useEffect(() => {
    document.addEventListener("scroll", () => {
      const scrollCheck = window.scrollY < 100;

      if (scrollCheck) {
        setHeaderBG("transparent ");
        setLinkColor("#fff");
      } else {
        setHeaderBG("#FFF");
        setLinkColor("#000");
      }
    });
  });

  const submitForm = async () => {
    if (form.name !== "" && form.message !== "" && form.phone !== "") {
      try {
        var form_data = new FormData();

        form_data.append("name", form.name);
        form_data.append("email", form.email);
        form_data.append("message", form.message);
        form_data.append("phone", form.phone);

        const request = await axios.post(
          "https://formspree.io/mzbadpvw",
          form_data,
          {
            headers: { "content-type": "multipart/form-data" },
          }
        );
        if (request.status === 200) {
          setIsSnackbarOpen(true);
          setIsModalOpen(false);
          setForm({
            name: "",
            phone: "",
            message: "",
            email: "",
          });
        }
      } catch (err) {
        console.log(err);
        setIsErrorSnackbarOpen(true);
      }
    } else {
      setIsErrorSnackbarOpen(true);
    }
  };

  return (
    <React.Fragment>
      <StyledAppBar position="fixed" bg={headerBG}>
        <StyledToolbar>
          <Link to={"/"}>
            <Logo />
          </Link>

          <div>
            {(() => {
              return NAVIGATION_LINKS.map((link) => {
                return (
                  <StyledButton
                    onClick={() => goTo(link.link)}
                    key={link.name}
                    color={linkColor}
                  >
                    {link.name}
                  </StyledButton>
                );
              });
            })()}

            <StyledButton
              color={linkColor}
              onClick={() => setIsModalOpen(true)}
            >
              Contact
            </StyledButton>
          </div>
        </StyledToolbar>
      </StyledAppBar>

      <Dialog
        open={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        aria-labelledby="form-dialog-title"
      >
        <DialogTitle id="form-dialog-title">Contact Us</DialogTitle>
        <DialogContent dividers>
          <DialogContentText id="alert-dialog-description">
            Fill out the below form & one of our team member will be in-touch
            with you soon.
          </DialogContentText>

          <ValidatorForm onSubmit={() => submitForm()}>
            <TextValidator
              autoFocus
              label="Full Name"
              onChange={(e) =>
                setForm({
                  ...form,
                  name: e.target.value,
                })
              }
              name="email"
              value={form.name}
              margin="dense"
              fullWidth
              required
              validators={["required"]}
              errorMessages={["this field is required"]}
            />

            <TextValidator
              label="Email Address"
              onChange={(e) =>
                setForm({
                  ...form,
                  email: e.target.value,
                })
              }
              name="email"
              value={form.email}
              type="email"
              fullWidth
              validators={["required", "isEmail"]}
              errorMessages={["this field is required", "email is not valid"]}
              margin="dense"
            />

            <br />
            <br />
            <MuiPhoneInput
              onlyCountries={["in"]}
              defaultCountry="in"
              value={form.phone}
              fullWidth
              inputProps={{
                name: "phone",
                required: true,
                autoFocus: true,
              }}
              onChange={(value) =>
                setForm({
                  ...form,
                  phone: value,
                })
              }
            />
            <TextField
              margin="dense"
              label="Message"
              type="email"
              fullWidth
              rows="3"
              multiline
              helperText={form.message === "" ? "Name Required!" : " "}
              required
              onChange={(e) =>
                setForm({
                  ...form,
                  message: e.target.value,
                })
              }
            />
            <br />
            <Button
              type="submit"
              startIcon={<SendIcon />}
              disabled={form.name === "" || form.message === ""}
              color="primary"
              variant="contained"
              size="medium"
            >
              Submit
            </Button>
            <br />
          </ValidatorForm>
        </DialogContent>
      </Dialog>

      <Snackbar
        open={isSnackbarOpen}
        autoHideDuration={5000}
        message="Email Sent!"
        action={
          <React.Fragment>
            <IconButton
              size="small"
              aria-label="close"
              color="inherit"
              onClick={() => setIsSnackbarOpen(false)}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </React.Fragment>
        }
      />

      <Snackbar
        open={isErrorSnackbarOpen}
        autoHideDuration={5000}
        message="Please check the form values again"
        action={
          <React.Fragment>
            <IconButton
              size="small"
              aria-label="close"
              color="inherit"
              onClick={() => setIsErrorSnackbarOpen(false)}
            >
              <CloseIcon fontSize="small" />
            </IconButton>
          </React.Fragment>
        }
      />
    </React.Fragment>
  );
};

export default Header;

const StyledAppBar = styled(AppBar)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  background-color: ${(props) => (props.bg ? props.bg : "#fff")} !important;
  transition-duration: 0.3s;
`;

const StyledToolbar = styled(Toolbar)`
  display: flex;
  justify-content: space-between;
  padding-left: 0;
`;

const StyledButton = styled(Button)`
  color: ${(props) => props.color};
`;

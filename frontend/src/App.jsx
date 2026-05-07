import { Component } from "react";
import axios from "axios";
import "./App.css";
import {
  Container,
  Card,
  Button,
  ListGroup
} from "react-bootstrap";
import ContactModal from "./components/ContactModal";

class App extends Component {
  state = {
    contactList: [],
    modal: false,
    activeContact: {
      first_name: "",
      last_name: "",
      address: "",
      email: "",
      phone_number: ""
    }
  };

  componentDidMount() {
    this.refreshList();
  }

  refreshList = () => {
    axios
      .get("http://localhost:8000/contacts/")
      .then(res => this.setState({ contactList: res.data }))
      .catch(err => console.log(err));
  };

  toggle = () => {
    this.setState({ modal: !this.state.modal });
  };

  handleChange = (e) => {
    const { name, value } = e.target;
    let contact = { ...this.state.activeContact };
    contact[name] = value;
    this.setState({ activeContact: contact });
  };

  handleSubmit = async () => {
  const { first_name, email, phone_number } = this.state.activeContact;

  if (!first_name || !email || !phone_number) {
    alert("Please fill all required fields");
    return;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    alert("Invalid email format");
    return;
  }

  const phonePattern = /^[0-9]{10}$/;
  if (!phonePattern.test(phone_number)) {
    alert("Phone must be 10 digits");
    return;
  }

  const contact = this.state.activeContact;

  try {
    if (contact.id) {
      await axios.put(
        `http://localhost:8000/contacts/${contact.id}/`,
        contact
      );
    } else {
      await axios.post("http://localhost:8000/contacts/", contact);
    }

    this.refreshList();
    this.toggle();

  } catch (err) {
  if (err.response && err.response.data) {
    const errorData = err.response.data;

    if (errorData.email) {
      const msg = errorData.email[0];

      if (msg.includes("valid")) {
        alert("Invalid email format!");
      } else if (msg.includes("exist") || msg.includes("unique")) {
        alert("Email already exists!");
      } else {
        alert(msg);
      }
    }

    else if (errorData.phone_number) {
      alert(errorData.phone_number[0]);
    }

    else {
      alert("Error: " + JSON.stringify(errorData));
    }

  } else {
    alert("Something went wrong");
  }
}
};

  handleDelete = (contact) => {
    axios
      .delete(`http://localhost:8000/contacts/${contact.id}/`)
      .then(() => this.refreshList());
  };

  createContact = () => {
    this.setState({
      activeContact: {
        first_name: "",
        last_name: "",
        address: "",
        email: "",
        phone_number: ""
      },
      modal: !this.state.modal
    });
  };

  editContact = (contact) => {
    this.setState({ activeContact: contact, modal: !this.state.modal });
  };

  renderContacts = () => {
    return this.state.contactList.map(contact => (
      <ListGroup.Item key={contact.id}>
        <div>
          <h5>{contact.first_name} {contact.last_name}</h5>
          <p>Email: {contact.email}</p>
          <p>Phone: {contact.phone_number}</p>
          <p>Address: {contact.address}</p>
        </div>
        <div className=" d-flex gap-2 justify-content-center">
        <Button variant="primary" onClick={() => this.editContact(contact)}>Edit</Button>
        <Button variant="danger" onClick={() => this.handleDelete(contact)}>Delete</Button>
        </div>
      </ListGroup.Item>
    ));
  };

  render() {
    return (
      <Container className="mt-5">
        <Card>
          <Card.Body>
            <Card.Title className="text-center text-primary mb-3 size-100px">
               Contact Manager
            </Card.Title>

            <Button variant="info" onClick={this.createContact}>
              Add Contact
            </Button>

            <ListGroup className="mt-4">
              {this.renderContacts()}
            </ListGroup>
          </Card.Body>
        </Card>

        {this.state.modal && (
          <ContactModal
            show={this.state.modal}
            toggle={this.toggle}
            onSave={this.handleSubmit}
            activeContact={this.state.activeContact}
            onChange={this.handleChange}
          />
        )}
      </Container>
    );
  }
}

export default App;
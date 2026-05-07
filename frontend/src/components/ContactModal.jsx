
import { Button, Form, Modal } from "react-bootstrap";

function ContactModal({ show, toggle, onSave, activeContact, onChange }) {
  return (
    <Modal show={show} onHide={toggle}>
      <Modal.Header>
        <Modal.Title>
          {activeContact.id ? "Edit Contact" : "Add Contact"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>

          <Form.Control
            name="first_name"
            value={activeContact.first_name}
            onChange={onChange}
            placeholder="First Name"
            className="mb-2"
          />

          <Form.Control
            name="last_name"
            value={activeContact.last_name}
            onChange={onChange}
            placeholder="Last Name"
            className="mb-2"
          />

          <Form.Control
            name="address"
            value={activeContact.address}
            onChange={onChange}
            placeholder="Address"
            className="mb-2"
          />

          <Form.Control
            name="email"
            value={activeContact.email}
            onChange={onChange}
            placeholder="Email"
            className="mb-2"
          />

          <Form.Control
            name="phone_number"
            value={activeContact.phone_number}
            onChange={onChange}
            placeholder="Phone"
            className="mb-2"
          />

        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button onClick={toggle}>Cancel</Button>
        <Button onClick={onSave}>Save</Button>
      </Modal.Footer>
    </Modal>
  );
}

export default ContactModal;
import { type RefObject } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';

interface SyntaxTreeFormProps {
  onClick: () => void;
  textareaRef: RefObject<HTMLTextAreaElement | null>;
}

export function SyntaxTreeForm({ onClick, textareaRef }: SyntaxTreeFormProps) {
  return (
    <Form>
      <Form.Group className="mb-3">
        <Form.Control
          as="textarea"
          rows={4}
          placeholder="Enter text..."
          ref={textareaRef}
        />
      </Form.Group>

      <div className="d-grid">
        <Button variant="primary" type="button" onClick={onClick}>
          Go
        </Button>
      </div>
    </Form>
  );
}

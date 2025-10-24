import Alert from 'react-bootstrap/Alert';
import Card from 'react-bootstrap/Card';
import Modal from 'react-bootstrap/Modal';
import Spinner from 'react-bootstrap/Spinner';
import Stack from 'react-bootstrap/Stack';


interface SyntaxTreeModalProps {
  show: boolean;
  onHide: () => void;
  isLoading: boolean;
  error: string | null;
  apiData: any
}

interface TreeRepr {
  ptb: string;
  svg: string;
}

export function SyntaxTreeModal({show, onHide, isLoading, error, apiData}: SyntaxTreeModalProps) {
  return (
    <Modal aria-labelledby="contained-modal-title"
      show={show}
      onHide={onHide}
      backdrop="static"
      keyboard={false}
      fullscreen={true}>
      <Modal.Header closeButton>
        <Modal.Title id="contained-modal-title">
          Syntax Tree
        </Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {isLoading && (
          <div className="text-center py-4">
            <Spinner animation="border" />
            <p className="mt-2">Parsing sentences...</p>
          </div>
        )}
        
        {error && !isLoading && (
          <Alert variant="danger">
            <strong>Error:</strong> {error}
          </Alert>
        )}
        
        {apiData && !isLoading && !error && (
          <Stack gap={3} className="mt-3">
            {apiData.length === 0 ? (
              <Card className="text-center">
                <Card.Body>
                  <Card.Text>No syntax tree elements found</Card.Text>
                </Card.Body>
              </Card>
            ) : (
              apiData.map((item: TreeRepr, index: number) => (
                <Card key={index} className="shadow-sm">
                  <Card.Header className="fw-bold">
                    {item.ptb}
                  </Card.Header>
                  <Card.Body className="d-flex align-items-center justify-content-center">
                    <div 
                      dangerouslySetInnerHTML={{ __html: item.svg }}
                      style={{ width: '100%', overflow: 'auto' }}
                    />
                  </Card.Body>
                </Card>
              ))
            )}
          </Stack>
        )}
      </Modal.Body>
    </Modal>
  );
}

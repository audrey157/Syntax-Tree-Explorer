import { useRef, useState } from 'react';

import Alert from 'react-bootstrap/Alert';
import Col from 'react-bootstrap/Col';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';

import { constituencyParser } from './constituencyParser';
import { SyntaxTreeForm } from './SyntaxTreeForm';
import { SyntaxTreeModal } from './SyntaxTreeModal';

import './App.css';


function App() {
  const [modalShow, setModalShow] = useState(false);
  const [apiData, setApiData] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const textareaRef = useRef<HTMLTextAreaElement>(null);

  async function handleOpen() {
    const content = textareaRef.current?.value || '';
    if (content.trim() === '') {
      setError("Please enter some text.");
      return;
    }
    setModalShow(true);
    setIsLoading(true);
    setError(null);
    setApiData(null);

    try {
      const response = await constituencyParser.parse(content);
      setApiData(response);
    } catch (err: any) {
      setError(err.message || 'API request failed');
    } finally {
      setIsLoading(false);
    }
  }
  
  function handleClose() {
    setModalShow(false);
    setError(null);
  }

  return (
    <Container>
      {/* Single row and column with centered content */}
      <Row className="justify-content-center">
        <Col>
          <h1 className="mb-3">Syntax Tree Explorer</h1>

          <p>
            Type sentences, and click "Go" to get constituency syntax trees. 
            Built with <a href="https://stanfordnlp.github.io/stanza/">Stanza</a> and <a href="https://www.nltk.org/">NLTK</a>.
          </p>

          <SyntaxTreeForm onClick={handleOpen} textareaRef={textareaRef} />

          { error && !modalShow &&
            (<Alert className='mt-1' variant='warning'>{error}</Alert>)
          }

          <SyntaxTreeModal show={modalShow} onHide={handleClose} isLoading={isLoading}
            error={error} apiData={apiData} />
        </Col>
      </Row>
    </Container>
  )
}

export default App

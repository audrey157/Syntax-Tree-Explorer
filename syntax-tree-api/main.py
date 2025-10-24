from contextlib import asynccontextmanager
import os
import stanza
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from stanza import Pipeline
from nltk import Tree
from config import get_settings
# from stanza.models.constituency.parse_tree import Tree


class Paragraph(BaseModel):
    text: str

class TreeRepr(BaseModel):
    ptb: str = Field(..., description="The constituency parse tree in Penn Treebank bracket format.")
    svg: str = Field(..., description="The constituency parse tree rendered as an SVG image.")

env = os.getenv("APP_ENV", "dev")
env_file = f".env.{env}"

settings = get_settings(env_file)


# Store the NLP pipeline globally so it persists across requests
nlp_pipeline = None

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup: download models and initialize pipeline
    global nlp_pipeline
    try:
        print("Downloading Stanza English models (if not already present)...")
        stanza.download("en")  # This will only download if not already present
        print("English models downloaded/verified successfully")
        
        # Initialize the pipeline
        nlp_pipeline = stanza.Pipeline(
            lang='en', 
            processors='tokenize,mwt,pos,constituency',
            download_method=None,
            verbose=False
        )
        print("NLP pipeline initialized successfully")
    except Exception as e:
        print(f"Error initializing NLP pipeline: {e}")
        raise
    
    yield
    
    # Shutdown: clean up resources if needed
    #print("Shutting down NLP resources")


app = FastAPI(title="Synax Tree Generator", version="0.5.0", lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.allowed_cors_origins,  # React app's origin
    allow_credentials=True,
    allow_methods=["*"],  # Allow all methods (GET, POST, etc.)
    allow_headers=["*"],  # Allow all headers
)

@app.post("/constituency")
def get_stanza_constituency(p: Paragraph) -> list[TreeRepr]:
    results = []

    doc = nlp_pipeline(p.text)

    for s in doc.sentences:
        # Get the constituency parse tree as a string
        tree_text = str(s.constituency)
            
        # Convert to NLTK tree and generate SVG
        nltk_tree = Tree.fromstring(tree_text)
        svg_content = nltk_tree._repr_svg_()
        
        # Add to results
        results.append(TreeRepr(ptb=tree_text, svg=svg_content))

    return results

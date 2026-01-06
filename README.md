# Snap Recall - AI Memory System

A full-stack AI-powered memory management application built with **FastAPI** (Python) backend and **Next.js** (TypeScript) frontend. This application allows users to store and retrieve memories using semantic search powered by vector embeddings and ChromaDB.

## Project Structure

```
snap-recall/
├── recall-server/          # Python FastAPI Backend
│   ├── src/
│   │   ├── chroma_db/      # ChromaDB vector database
│   │   ├── config/         # Database configuration
│   │   ├── service/        # Business logic services
│   │   └── main.py         # Application entry point
│   ├── .env               # Environment variables
│   └── requirements.txt   # Python dependencies
└── recall-ui/             # Next.js Frontend
    ├── pages/             # Next.js pages
    ├── styles/            # CSS modules & themes
    └── package.json       # Node.js dependencies
```

## Features

### Backend (FastAPI)
- **Memory Storage**: Save text-based memories with vector embeddings
- **Semantic Search**: Retrieve memories using natural language queries
- **Vector Database**: ChromaDB for efficient similarity search
- **Input Classification**: Automatic detection of memory vs query inputs
- **RESTful API**: Clean endpoints for memory operations
- **CORS Support**: Cross-origin requests enabled

### Frontend (Next.js)
- **Modern UI**: Material-UI components with gradient design
- **Dual Mode Interface**: Switch between adding and recalling memories
- **Real-time Search**: Instant memory retrieval with semantic matching
- **Responsive Design**: Mobile-friendly interface
- **TypeScript**: Type-safe development
- **Visual Feedback**: Loading states and error handling

## Technology Stack

### Backend
- **FastAPI**: Modern Python web framework
- **ChromaDB**: Vector database for embeddings
- **Pydantic**: Data validation and modeling
- **Uvicorn**: ASGI server
- **Vector Embeddings**: Semantic text representation

### Frontend
- **Next.js 16**: React framework
- **React 19**: UI library
- **TypeScript**: Type safety
- **Material-UI**: Component library
- **Lucide React**: Icons
- **Bootstrap**: Additional styling

## Prerequisites

- Python 3.8+
- Node.js 18+
- ChromaDB dependencies

## Installation & Setup

### 1. Backend Setup

```bash
cd recall-server

# Create virtual environment
python -m venv env
source env/bin/activate  # On Windows: env\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file (if needed)
touch .env

# Run the server
python -m src.main
```

The backend will run on `http://localhost:8000`

### 2. Frontend Setup

```bash
cd recall-ui

# Install dependencies
npm install

# Run development server
npm run dev
```

The frontend will run on `http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/remember` | Store a new memory |
| POST | `/recall` | Search and retrieve memories |

### API Usage

#### Store Memory
```bash
curl -X POST "http://localhost:8000/remember" \
  -H "Content-Type: application/json" \
  -d '{"text": "memory: I learned React hooks today"}'
```

#### Recall Memory
```bash
curl -X POST "http://localhost:8000/recall" \
  -H "Content-Type: application/json" \
  -d '{"text": "React learning"}'
```

## Key Components

### Backend Services
- **MemoryAgent**: Classifies input as memory or query
- **Database Config**: ChromaDB collection management
- **Embedding Service**: Text vectorization for semantic search

### Frontend Components
- **Memory Interface**: Dual-mode input for adding/searching
- **Memory Cards**: Display retrieved memories
- **Tab Navigation**: Switch between add and recall modes
- **Stats Display**: Show memory count

## Data Flow

1. User enters text in frontend interface
2. Frontend determines mode (add/recall) and makes API call
3. Backend classifies input and processes accordingly:
   - **Add Mode**: Generates embedding and stores in ChromaDB
   - **Recall Mode**: Searches similar memories using vector similarity
4. Results returned and displayed in frontend

## Memory Storage

- **Vector Database**: ChromaDB for persistent storage
- **Embeddings**: Text converted to vector representations
- **Similarity Search**: Cosine similarity for memory retrieval
- **Metadata**: Timestamps and additional context stored
- **Filtering**: Similarity threshold for relevant results

## Configuration

### Similarity Threshold
Default similarity threshold is `0.5` - adjust in `database.py`:
```python
def query_memory(query_embedding, n_result=3, similarity_threshold=0.5):
```

### Server Configuration
Update server URL in frontend (`pages/index.tsx`):
```typescript
const response = await fetch("http://localhost:8000/remember", {
```

## Running the Application

1. Start the backend server: `python -m src.main` (port 8000)
2. Start the frontend: `npm run dev` (port 3000)
3. Open browser to `http://localhost:3000`
4. Start storing and recalling memories!

## Development Notes

- **Vector Storage**: Uses ChromaDB for persistent vector storage
- **Input Processing**: Automatic classification of memory vs query
- **Semantic Search**: Retrieves contextually similar memories
- **Error Handling**: Comprehensive error management
- **Responsive UI**: Works on desktop and mobile devices

## Future Enhancements

- User authentication and personal memory spaces
- Memory categorization and tagging
- Export/import memory collections
- Advanced search filters
- Memory sharing capabilities
- Integration with external knowledge bases
- Voice input/output support
- Memory visualization and analytics

**Built with ❤️ using FastAPI, Next.js, and ChromaDB**
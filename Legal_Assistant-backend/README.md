# Legal Assistant Backend

Backend API for Legal Assistant - A RAG-powered chatbot for US legal queries using Pinecone vector database, Google Gemini AI, and LangChain.

## Features

- **RAG (Retrieval-Augmented Generation)**: Answers legal queries based on indexed legal documents
- **Vector Search**: Uses Pinecone for semantic search across legal documents
- **Google Gemini AI**: Leverages Gemini 2.5 Flash for text generation and text-embedding-004 for embeddings
- **User Authentication**: JWT-based auth with Google OAuth support
- **PDF Processing**: Automatically extracts and chunks text from legal PDFs
- **RESTful API**: Express.js backend with CORS support

## Prerequisites

- Node.js >= 18.0.0 (< 24.0.0)
- MongoDB (local or Atlas)
- Pinecone account and API key
- Google Gemini API key
- Google OAuth credentials (for authentication)

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment Variables

Copy `.env.example` to `.env` and fill in your credentials:

```bash
cp .env.example .env
```

Required environment variables:
- `PORT`: Server port (default: 8080)
- `MONGO_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `PINECONE_API_KEY`: Your Pinecone API key
- `PINECONE_ENV`: Pinecone environment (e.g., us-east1-gcp)
- `INDEX_NAME`: Pinecone index name (default: legal-chatbot)
- `GEMINI_API_KEY`: Your Google Gemini API key
- `GOOGLE_CLIENT_ID`: Google OAuth client ID
- `CORS_ORIGIN`: Allowed CORS origins (comma-separated)
- `SYSTEM_PROMPT`: (Optional) Custom system prompt for the legal assistant

### 3. Add Legal Documents

Place your legal PDF documents in the `data/` directory. Recommended documents:

**Foundational:**
- The Constitution of the United States

**Federal Statutes (United States Code):**
- Title 18 U.S.C. - Crimes and Criminal Procedure
- Title 28 U.S.C. - Judiciary and Judicial Procedure
- Title 11 U.S.C. - Bankruptcy

**Federal Rules:**
- Federal Rules of Civil Procedure (FRCP)
- Federal Rules of Criminal Procedure (FRCrP)
- Federal Rules of Evidence (FRE)

**State Laws (Optional):**
- State-specific Civil Code and Penal Code

You can download these from:
- [GovInfo](https://www.govinfo.gov/)
- [Cornell Legal Information Institute](https://www.law.cornell.edu/)

### 4. Build the Vector Index

After adding your legal PDFs to the `data/` directory, run:

```bash
node build-index.js
```

This will:
1. Extract text from all PDFs in the `data/` directory
2. Chunk the text into manageable pieces
3. Generate embeddings using Google's text-embedding-004 model
4. Upload vectors to your Pinecone index

Expected output: `✅ All done indexing!`

### 5. Start the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start on the configured PORT (default: 8080).

## API Endpoints

### Authentication

- `POST /api/auth/signup` - Register a new user
- `POST /api/auth/login` - Login with email/password
- `POST /api/auth/google` - Login with Google OAuth
- `GET /api/auth/me` - Get current user (requires auth)

### Chat

- `POST /api/chat/query` - Send a legal query (requires auth)

### Admin

- `GET /api/admin/users` - List all users (admin only)
- `DELETE /api/admin/users/:id` - Delete a user (admin only)

## Project Structure

```
legal-assistant-backend/
├── config/           # Configuration files
├── controllers/      # Route controllers
├── data/            # Legal PDF documents (add your PDFs here)
├── middleware/      # Express middleware
├── models/          # MongoDB models
├── routes/          # API routes
├── services/        # Business logic (RAG, Pinecone, etc.)
├── tests/           # Test files
├── utils/           # Utility functions
├── build-index.js   # Script to build vector index
├── server.js        # Main server file
└── package.json     # Dependencies
```

## How It Works

1. **Document Indexing**: PDFs are processed, chunked, and embedded using Google's text-embedding-004 model (768 dimensions)
2. **Query Processing**: User queries are embedded using the same model
3. **Vector Search**: Pinecone finds the most relevant document chunks based on semantic similarity
4. **Response Generation**: Gemini 2.5 Flash generates a response based on the retrieved context and system prompt
5. **Citation**: Responses include source citations from the legal documents

## Testing

Run the test suite:

```bash
npm test
```

## Important Notes

> **Legal Disclaimer**: This chatbot provides legal information for educational purposes only and does not constitute legal advice. Users should consult with a qualified attorney for specific legal matters.

> **Data Privacy**: Ensure your MongoDB and Pinecone instances are properly secured. Never commit `.env` files to version control.

> **Index Rebuilding**: Running `build-index.js` will replace all existing vectors in your Pinecone index. Make sure you're using the correct index name.

## Troubleshooting

**Issue**: "No PDFs found in data/"
- **Solution**: Ensure PDF files are in the `data/` directory and have `.pdf` extension

**Issue**: "Pinecone connection failed"
- **Solution**: Verify your `PINECONE_API_KEY` and `PINECONE_ENV` are correct

**Issue**: "Gemini API error"
- **Solution**: Check your `GEMINI_API_KEY` is valid and has sufficient quota

**Issue**: Port already in use
- **Solution**: Change the `PORT` in your `.env` file or stop the process using port 8080

## License

MIT

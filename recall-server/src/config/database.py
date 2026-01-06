import chromadb

client = chromadb.PersistentClient(path="./src/chroma_db")


collection_name = "memories"

if "memories" in [c.name for c in client.list_collections()]:
    collection = client.get_collection(name=collection_name)
else:
    collection = client.create_collection(name=collection_name)

def add_memory(id: str, text: str, embedding):
    collection.add(
        ids=[id],
        documents=[text],
        embeddings=[embedding],
        metadatas=[{"timestamp": "now"}]
    )

def query_memory(query_embedding, n_result=3, similarity_threshold=0.5):
    results = collection.query(
        query_embeddings=[query_embedding],
        n_results=n_result
    )
    
    # Filter results based on similarity threshold (lower distance = higher similarity)
    if results and 'distances' in results and results['distances']:
        distances = results['distances'][0]
        documents = results['documents'][0]
        
        # Filter out results with distance > threshold (less similar)
        filtered_docs = []
        for i, distance in enumerate(distances):
            if distance <= similarity_threshold:
                filtered_docs.append(documents[i])
        
        print(f"Search distances: {distances}")
        print(f"Filtered documents: {filtered_docs}")
        
        # Return filtered results
        return {"documents": [filtered_docs]}
    
    return results

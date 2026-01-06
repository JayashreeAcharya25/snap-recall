import { Box, Grid, Card, Typography, TextField, Button, CircularProgress, Alert, Chip } from "@mui/material";
import { useState } from "react";
import { Send, Search, Clock, Plus, Brain, Album, Pin, BookCopy } from "lucide-react";

export default function Home() {
  const [inputText, setInputText] = useState("");
  const [memories, setMemories] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<"add" | "recall">("add");

  const handleAddMemory = async () => {
    if (!inputText.trim()) {
      setError("Please enter a memory");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch("http://192.168.15.118:8000/remember", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: `memory: ${inputText}` }),
      });

      if (response.ok) {
        setInputText("");
        setMemories([inputText, ...memories]);
        setActiveTab("recall");
      } else {
        setError("Failed to save memory");
      }
    } catch (err) {
      setError("Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  const handleRecallMemory = async () => {
    if (!inputText.trim()) {
      setError("Please enter a query");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await fetch("http://192.168.15.118:8000/recall", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: inputText }),
      });

      const data = await response.json();
      if (data.results) {
        setMemories(data.results);
        setInputText("");
      } else {
        setError("No memories found");
      }
    } catch (err) {
      setError("Error recalling memories");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ 
      minHeight: "100vh", 
      background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      p: 4 
    }}>
      <Grid container spacing={3} maxWidth="1200px" mx="auto">
        {/* Header */}
        <Grid size={{ xs: 12 }}>
          <Box sx={{ textAlign: "center", color: "white", mb: 4 }}>
            <Typography variant="h3" fontWeight={800} gutterBottom>
             <Brain/> Snap Recall
            </Typography>
            <Typography variant="body1" sx={{ opacity: 0.9 }}>
              Remember everything, forget nothing
            </Typography>
          </Box>
        </Grid>

        {/* Main Input Section */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Card sx={{ p: 4, borderRadius: 1, boxShadow: "0 10px 40px rgba(0,0,0,0.2)" }}>
            <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
              <Chip
                label="Add Memory"
                onClick={() => setActiveTab("add")}
                variant={activeTab === "add" ? "filled" : "outlined"}
                color="primary"
                icon={<Plus size={18} />}
              />
              <Chip
                label="Recall Memory"
                onClick={() => setActiveTab("recall")}
                variant={activeTab === "recall" ? "filled" : "outlined"}
                color="primary"
                icon={<Search size={18} />}
              />
            </Box>

            <Typography variant="h6" sx={{ mb: 2, color: "#333" }}>
              {activeTab === "add" ? <><Album size={14}/> Save a Memory</> : <><Search size={14}/> Search Your Memories</> }
            </Typography>

            <TextField
              fullWidth
              multiline
              rows={4}
              placeholder={activeTab === "add" ? "Write something you want to remember..." : "Ask to recall a memory..."}
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              variant="outlined"
              sx={{ mb: 2 }}
            />

            {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

            <Button
              fullWidth
              variant="contained"
              color="primary"
              size="large"
              disabled={loading || !inputText.trim()}
              onClick={activeTab === "add" ? handleAddMemory : handleRecallMemory}
              sx={{ py: 1.5, fontSize: "1rem", fontWeight: 600 }}
              endIcon={loading ? <CircularProgress size={20} /> : <Send size={20} />}
            >
              {loading ? "Processing..." : (activeTab === "add" ? "Save Memory" : "Search Memories")}
            </Button>
          </Card>
        </Grid>

        {/* Quick Stats */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Card sx={{ p: 3, borderRadius: 1, textAlign: "center", background: "rgba(255,255,255,0.95)" }}>
            <Clock size={40} style={{ color: "#667eea", marginBottom: 16 }} />
            <Typography variant="h4" fontWeight={700} color="#667eea">
              {memories.length}
            </Typography>
            <Typography variant="body2" color="textSecondary">
              Memories Stored
            </Typography>
          </Card>
        </Grid>

        {/* Memories Display */}
        {memories.length > 0 && (
          <Grid size={{ xs: 12 }}>
            <Typography variant="h6" sx={{ mb: 2, color: "white", fontWeight: 700 }}>
              {activeTab === "recall" ? <><Pin size={14}/> Related Memories</> : <><BookCopy size={14}/> Recent Memories</> }
            </Typography>
            <Grid container spacing={2}>
              {memories.map((memory, i) => (
                <Grid size={{ xs: 12, md: 6 }} key={i}>
                  <Card sx={{ 
                    p: 3, 
                    borderRadius: 1,
                    borderLeft: "4px solid #667eea",
                    background: "rgba(255,255,255,0.95)",
                    transition: "all 0.3s",
                    "&:hover": { boxShadow: "0 8px 20px rgba(0,0,0,0.15)" }
                  }}>
                    <Typography variant="body2" sx={{ lineHeight: 1.6, color: "#333" }}>
                      {memory.replace(/^memory:\s*/, "")}
                    </Typography>
                    <Typography variant="caption" sx={{ mt: 2, display: "block", color: "#999" }}>
                      Just now
                    </Typography>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Grid>
        )}
      </Grid>
    </Box>
  );
}
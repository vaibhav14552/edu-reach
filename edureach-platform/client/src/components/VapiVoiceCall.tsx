
import { useEffect, useRef, useState } from "react";
import Vapi from "@vapi-ai/web";

const apiKey = import.meta.env.VITE_VAPI_PUBLIC_KEY;
const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID;

type CallStatus = "idle" | "connecting" | "connected";

function VapiVoiceCall() {
  const vapiRef = useRef<Vapi | null>(null);

  const [status, setStatus] = useState<CallStatus>("idle");
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!apiKey || !assistantId) {
      setError("Vapi public key or assistant ID is missing.");
      return;
    }

    const vapi = new Vapi(apiKey);
    vapiRef.current = vapi;

    // Call started
    vapi.on("call-start", () => {
      setStatus("connected");
      setError("");
      console.log("Vapi call started");
    });

    // Call ended
    vapi.on("call-end", () => {
      setStatus("idle");
      setIsSpeaking(false);
      console.log("Vapi call ended");
    });

    // Assistant starts speaking
    vapi.on("speech-start", () => {
      setIsSpeaking(true);
    });

    // Assistant stops speaking
    vapi.on("speech-end", () => {
      setIsSpeaking(false);
    });

    // Listen for errors
    vapi.on("error", (error) => {
      console.error("Vapi error:", error);
      setError("Voice call encountered an error. Check the console.");
      setStatus("idle");
      setIsSpeaking(false);
    });

    return () => {
      void vapi.stop();
      vapiRef.current = null;
    };
  }, []);

  const startCall = async () => {
    if (!vapiRef.current) {
      setError("Vapi is not initialized.");
      return;
    }

    try {
      setError("");
      setStatus("connecting");

      await vapiRef.current.start(assistantId);
    } catch (error) {
      console.error("Failed to start Vapi call:", error);
      setError("Unable to start the voice call.");
      setStatus("idle");
    }
  };

  const endCall = () => {
    vapiRef.current?.stop();
  };

  return (
    <div>
      <h3>EduReach Voice Assistant</h3>

      <p>
        {status === "idle" && "Ready to talk"}
        {status === "connecting" && "Connecting..."}
        {status === "connected" && (
          isSpeaking ? "Assistant is speaking..." : "Listening..."
        )}
      </p>

      {status === "idle" ? (
        <button onClick={startCall}>
          Start Voice Call
        </button>
      ) : (
        <button onClick={endCall} disabled={status === "connecting"}>
          End Call
        </button>
      )}

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

export default VapiVoiceCall;

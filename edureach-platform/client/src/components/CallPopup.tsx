
import { useEffect, useRef, useState } from "react";
import {
  X,
  Mic,
  CheckCircle,
  AlertCircle,
  Loader2,
} from "lucide-react";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { vapiFormContent } from "../data/content";
import Vapi from "@vapi-ai/web";

interface CallPopupProps {
  open: boolean;
  onClose: () => void;
}

type CallStatus =
  | "form"
  | "connecting"
  | "connected"
  | "done"
  | "error";

const apiKey = import.meta.env.VITE_VAPI_PUBLIC_KEY;
const assistantId = import.meta.env.VITE_VAPI_ASSISTANT_ID;

export default function CallPopup({ open, onClose }: CallPopupProps) {
  const { user } = useAuth();

  const vapiRef = useRef<Vapi | null>(null);

  const [course, setCourse] = useState("");
  const [topic, setTopic] = useState("");
  const [status, setStatus] = useState<CallStatus>("form");
  const [isSpeaking, setIsSpeaking] = useState(false);

  // Initialize Vapi when the popup opens
  useEffect(() => {
    if (!open) return;

    if (!apiKey || !assistantId) {
      console.error("Vapi credentials are missing");
      setStatus("error");
      return;
    }

    const vapi = new Vapi(apiKey);
    vapiRef.current = vapi;

    vapi.on("call-start", () => {
      setStatus("connected");
      toast.success("Connected to Ava!");
    });

    vapi.on("call-end", () => {
      setStatus((current) =>
        current === "error" ? "error" : "done"
      );
      setIsSpeaking(false);
    });

    vapi.on("speech-start", () => {
      setIsSpeaking(true);
    });

    vapi.on("speech-end", () => {
      setIsSpeaking(false);
    });

    vapi.on("error", (error) => {
      console.error("Vapi error:", error);
      setStatus("error");
      setIsSpeaking(false);
      toast.error("Voice conversation failed.");
    });

    return () => {
      void vapi.stop();
      vapiRef.current = null;
    };
  }, [open]);

  // Start browser voice conversation
  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!course || !topic) {
      toast.error("Please fill in all fields");
      return;
    }

    const vapi = vapiRef.current;

    if (!vapi || !assistantId) {
      setStatus("error");
      toast.error("Vapi is not initialized");
      return;
    }

    try {
      setStatus("connecting");

      await vapi.start(assistantId, {
        variableValues: {
          name: user?.name || "there",
          course,
          topic,
        },
      });
    } catch (error) {
      console.error("Failed to start Vapi:", error);
      setStatus("error");
      toast.error("Unable to start voice conversation");
    }
  };

  const handleEndCall = () => {
    void vapiRef.current?.stop();
  };

  const reset = () => {
    setStatus("form");
    setCourse("");
    setTopic("");
    setIsSpeaking(false);
  };

  const handleClose = () => {
    reset();
    onClose();
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 px-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative">

        {/* Close */}
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="bg-maroon rounded-t-2xl px-6 py-5">
          <h3 className="font-heading text-xl font-bold text-white">
            Talk to Our AI Counselor
          </h3>

          <p className="text-white/70 text-sm mt-1">
            Speak directly with Ava through your browser
          </p>
        </div>

        <div className="p-6">

          {/* Initial Form */}
          {status === "form" && (
            <form onSubmit={handleSubmit} className="space-y-4">

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name
                </label>

                <input
                  type="text"
                  value={user?.name || ""}
                  readOnly
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-600 text-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Interested Course *
                </label>

                <select
                  value={course}
                  onChange={(e) => setCourse(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm"
                >
                  <option value="">Select a course</option>

                  {vapiFormContent.courses.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  What do you want to know? *
                </label>

                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm"
                >
                  <option value="">Select a topic</option>

                  {vapiFormContent.topics.map((t) => (
                    <option key={t} value={t}>
                      {t}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                className="w-full bg-maroon text-white py-3 rounded-lg font-semibold hover:bg-maroon-dark"
              >
                <Mic className="w-4 h-4 inline mr-2" />
                Start Voice Conversation
              </button>
            </form>
          )}

          {/* Connecting */}
          {status === "connecting" && (
            <div className="text-center py-10">
              <Loader2 className="w-10 h-10 text-maroon mx-auto animate-spin mb-3" />

              <h3 className="font-heading text-lg font-bold text-gray-900 mb-1">
                Connecting to Ava...
              </h3>

              <p className="text-gray-500 text-sm">
                Allow microphone access when your browser asks.
              </p>
            </div>
          )}

          {/* Connected */}
          {status === "connected" && (
            <div className="text-center py-10">
              <Mic className="w-12 h-12 text-maroon mx-auto mb-3" />

              <h3 className="font-heading text-lg font-bold text-gray-900 mb-1">
                You're Connected!
              </h3>

              <p className="text-gray-500 text-sm mb-6">
                {isSpeaking
                  ? "Ava is speaking..."
                  : "Listening... Speak to Ava."}
              </p>

              <button
                onClick={handleEndCall}
                className="bg-red-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-700"
              >
                End Conversation
              </button>
            </div>
          )}

          {/* Completed */}
          {status === "done" && (
            <div className="text-center py-10">
              <CheckCircle className="w-10 h-10 text-green-500 mx-auto mb-3" />

              <h3 className="font-heading text-lg font-bold text-gray-900 mb-1">
                Conversation Ended
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                Thank you for speaking with Ava!
              </p>

              <button
                onClick={reset}
                className="text-maroon font-medium text-sm hover:underline"
              >
                Start Another Conversation
              </button>
            </div>
          )}

          {/* Error */}
          {status === "error" && (
            <div className="text-center py-10">
              <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />

              <h3 className="font-heading text-lg font-bold text-gray-900 mb-1">
                Voice Conversation Failed
              </h3>

              <p className="text-gray-500 text-sm mb-4">
                Check your Vapi credentials, microphone permissions
                and browser console.
              </p>

              <button
                onClick={reset}
                className="bg-maroon text-white px-5 py-2 rounded-lg text-sm"
              >
                Try Again
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}

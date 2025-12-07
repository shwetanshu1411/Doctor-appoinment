// Chatbot.js
import  { useState } from "react";
import { Widget, addResponseMessage } from "react-chat-widget";
import "react-chat-widget/lib/styles.css";
import axios from "axios";

const Chatbot = () => {
  const [loading, setLoading] = useState(false);

  const handleNewUserMessage = async (message) => {
    setLoading(true);

    try {
      // Replace with your Dialogflow API endpoint or fulfillment webhook
      const response = await axios.post(
        "https://dialogflow.googleapis.com/v2/projects/your-project-id/agent/sessions/unique-session-id:detectIntent",
        {
          queryInput: {
            text: {
              text: message,
              languageCode: "en-US",
            },
          },
        },
        {
          headers: {
            Authorization: `Bearer YOUR_DIALOGFLOW_ACCESS_TOKEN`,
          },
        }
      );

      const botMessage =
        response.data.queryResult.fulfillmentText || "I'm sorry, I couldn't understand that.";
      addResponseMessage(botMessage);
    } catch (error) {
      console.error("Error communicating with the chatbot:", error);
      addResponseMessage("Sorry, something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Widget
        title="Hospital Assistant"
        subtitle="How can I assist you today?"
        handleNewUserMessage={handleNewUserMessage}
        senderPlaceHolder="Type your message..."
      />
      {loading && <p>Loading...</p>}
    </div>
  );
};

export default Chatbot;

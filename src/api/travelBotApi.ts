export type TravelBotResponse = {
  response: string;
  intent?: string;
};

export type UnknownQuestion = {
  id: number;
  question: string;
  createdAt?: string;
};

const API_BASE_URL = "http://localhost:5292/api";

export async function sendMessageToTravelBot(
  message: string
): Promise<TravelBotResponse> {
  const res = await fetch(`${API_BASE_URL}/travelbot/chat`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message }),
  });

  if (!res.ok) {
    throw new Error("Failed to connect TravelBot backend");
  }

  return res.json();
}

export async function getUnknownTravelQuestions(): Promise<UnknownQuestion[]> {
  const res = await fetch(`${API_BASE_URL}/travelbot/unknown`);

  if (!res.ok) {
    throw new Error("Failed to load unknown questions");
  }

  return res.json();
}

export async function teachTravelBot(
  question: string,
  answer: string,
  intent: string
): Promise<void> {
  const res = await fetch(`${API_BASE_URL}/travelbot/teach`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      question,
      answer,
      intent,
    }),
  });

  if (!res.ok) {
    throw new Error("Failed to teach TravelBot");
  }
}
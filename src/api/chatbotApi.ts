// D:\Chipzy\ESOFT LEC\CWAI_ChatBot\course-advisor-chatbotnpm\api\chatbotApi.ts

import axios from "axios";

const API_BASE_URL = "http://localhost:5292/api/chatbot";

export type ChatResponse = {
  response: string;
  intent: string;
  learned: boolean;
};

export type UnknownQuestion = {
  id: number;
  question: string;
  askedDate: string;
  isAnswered: boolean;
};

export const sendMessageToBot = async (
  message: string
): Promise<ChatResponse> => {
  const response = await axios.post(`${API_BASE_URL}/chat`, {
    message,
  });

  return response.data;
};

export const getUnknownQuestions = async (): Promise<UnknownQuestion[]> => {
  const response = await axios.get(`${API_BASE_URL}/unknown`);
  return response.data;
};

export const teachBot = async (
  question: string,
  answer: string,
  intent: string
) => {
  const response = await axios.post(`${API_BASE_URL}/teach`, {
    question,
    answer,
    intent,
  });

  return response.data;
};
import axios from 'axios';
import config from '../config';

interface Prediction {
  description: string;
  matched_substrings: {
    length: number;
    offset: number;
  }[];
  place_id: string;
  reference: string;
  structured_formatting: {
    main_text: string;
    main_text_matched_substrings: {
      length: number;
      offset: number;
    }[];
    secondary_text: string;
  };
  terms: {
    offset: number;
    value: string;
  }[];
  types: string[];
}

interface PredictionsResponse {
  predictions: Prediction[];
  status: string;
}

const getAddressPrediction = async (input: string) => {
  const response = await axios.get<PredictionsResponse>(
    `https://maps.googleapis.com/maps/api/place/autocomplete/json`,
    {
      params: {
        key: config.GOOGLE_PLACES_API_KEY,
        input,
      },
    }
  );

  return response.data;
};

export default {
  getAddressPrediction,
};

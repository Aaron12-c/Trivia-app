const API_URL = 'https://opentdb.com/api.php?amount=10&difficulty=hard&type=boolean';
function decodeHTMLEntities(text) {
  if (!text) return '';
  const textarea = document.createElement('textarea');
  textarea.innerHTML = text;
  return textarea.value;
}
export const fetchQuestions = async () => {
  try {
    console.log('Fetching questions from API...');
    const response = await fetch(API_URL);
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    console.log('API response:', data);
    
    if (data.response_code === 0 && data.results && data.results.length > 0) {
      
      const formattedQuestions = data.results.map((q, index) => ({
        id: index + 1,
        question: decodeHTMLEntities(q.question),
        category: q.category,
        correctAnswer: q.correct_answer === 'True',
        options: ['True', 'False'],
        difficulty: q.difficulty
      }));
      
      console.log(`Successfully loaded ${formattedQuestions.length} questions`);
      return formattedQuestions;
    } else {
      console.warn('API returned no results or error code:', data.response_code);
      return [];
    }
  } catch (error) {
    console.error('Error in fetchQuestions:', error.message);
    return []; 
  }
};


export default { fetchQuestions };
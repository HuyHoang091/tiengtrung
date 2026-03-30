import { useState, useCallback, useRef } from 'react';

export function useSpeechRecognition() {
  const [listening, setListening] = useState(null);
  const recognitionRef = useRef(null);

  // Setup recognition lazily
  const getRecognition = useCallback(() => {
    if (!recognitionRef.current && typeof window !== 'undefined') {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (SR) {
        recognitionRef.current = new SR();
        recognitionRef.current.lang = 'zh-CN';
        recognitionRef.current.continuous = false;
        recognitionRef.current.interimResults = false;
        recognitionRef.current.maxAlternatives = 1;
      }
    }
    return recognitionRef.current;
  }, []);

  const startListening = useCallback((key, onResult) => {
    const recognition = getRecognition();
    if (!recognition) {
      alert('Trình duyệt không hỗ trợ Speech Recognition');
      return;
    }

    if (listening === key) {
      recognition.abort();
      setListening(null);
      return;
    }

    setListening(key);

    recognition.onresult = (e) => {
      let transcript = '';
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) {
          transcript += e.results[i][0].transcript;
        }
      }
      if (transcript.trim()) {
        onResult(transcript.trim());
        setListening(null);
      }
    };

    recognition.onend = () => setListening(null);

    recognition.onerror = (e) => {
      let msg = e.error;
      if (e.error === 'network') msg = 'Lỗi kết nối. Kiểm tra microphone và internet.';
      else if (e.error === 'no-speech') msg = 'Không phát hiện tiếng nói. Hãy nói chậm hơn.';
      alert(msg);
      setListening(null);
    };

    recognition.start();
  }, [listening, getRecognition]);

  return { listening, startListening };
}

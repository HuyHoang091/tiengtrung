import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './components/Dashboard/Dashboard';
import PinyinPractice from './components/PinyinPractice/PinyinPractice';
import ReadingPractice from './components/ReadingPractice/ReadingPractice';
import SpeakingPractice from './components/SpeakingPractice/SpeakingPractice';
import Flashcard from './components/Flashcard/Flashcard';
import PinyinLearning from './components/PinyinLearning/PinyinLearning';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/pinyin-practice" element={<PinyinPractice />} />
          <Route path="/reading" element={<ReadingPractice />} />
          <Route path="/speaking" element={<SpeakingPractice />} />
          <Route path="/flashcard" element={<Flashcard />} />
          <Route path="/pinyin-learn" element={<PinyinLearning />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

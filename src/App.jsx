import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './components/Dashboard/Dashboard';
import PinyinPractice from './components/PinyinPractice/PinyinPractice';
import ReadingPractice from './components/ReadingPractice/ReadingPractice';
import SpeakingPractice from './components/SpeakingPractice/SpeakingPractice';
import Flashcard from './components/Flashcard/Flashcard';
import PinyinLearning from './components/PinyinLearning/PinyinLearning';
import Review from './components/Review/Review';
import Writing from './components/Writing/Writing';
import Listening from './components/Listening/Listening';
import MatchingGame from './components/MatchingGame/MatchingGame';
import Search from './components/Search/Search';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/review" element={<Review />} />
          <Route path="/pinyin-practice" element={<PinyinPractice />} />
          <Route path="/reading" element={<ReadingPractice />} />
          <Route path="/listening" element={<Listening />} />
          <Route path="/speaking" element={<SpeakingPractice />} />
          <Route path="/writing" element={<Writing />} />
          <Route path="/flashcard" element={<Flashcard />} />
          <Route path="/matching" element={<MatchingGame />} />
          <Route path="/pinyin-learn" element={<PinyinLearning />} />
          <Route path="/search" element={<Search />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

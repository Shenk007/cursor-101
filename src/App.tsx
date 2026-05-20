import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import { ProgressProvider } from "./state/ProgressContext";
import Home from "./pages/Home";
import Courses from "./pages/Courses";
import LessonPage from "./pages/Lesson";
import HistoryPage from "./pages/History";
import About from "./pages/About";

export default function App() {
  return (
    <ProgressProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/lesson/:moduleId/:lessonId" element={<LessonPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/about" element={<About />} />
          <Route
            path="*"
            element={
              <div className="card p-10 text-center">
                <h2 className="text-xl font-semibold text-white">页面不存在</h2>
                <p className="text-sm text-slate-400 mt-2">
                  这个链接没有对应的页面，可能是地址写错了。
                </p>
              </div>
            }
          />
        </Route>
      </Routes>
    </ProgressProvider>
  );
}

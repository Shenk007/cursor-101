import { Link, NavLink, Outlet } from "react-router-dom";
import { useProgress } from "@/state/ProgressContext";
import { classNames } from "@/lib/utils";

export default function Layout() {
  const { overallPercent, completedLessonsCount, totalLessonsCount } = useProgress();

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-30 border-b border-bg-border/80 bg-bg-base/70 backdrop-blur supports-[backdrop-filter]:bg-bg-base/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-4">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-accent-500 grid place-items-center text-bg-base font-bold font-mono text-xs shadow-glow">
              101
            </div>
            <div className="leading-tight">
              <div className="font-semibold text-white text-[15px] group-hover:text-brand-300 transition">
                Cursor 101
              </div>
              <div className="text-[11px] text-slate-400 -mt-0.5">
                从零上手 Cursor 的体系化教程
              </div>
            </div>
          </Link>

          <nav className="ml-4 hidden sm:flex items-center gap-1 text-sm">
            <HeaderLink to="/" end>
              首页
            </HeaderLink>
            <HeaderLink to="/courses">课程目录</HeaderLink>
            <HeaderLink to="/history">学习历史</HeaderLink>
            <HeaderLink to="/about">关于</HeaderLink>
          </nav>

          <div className="ml-auto flex items-center gap-3">
            <div className="hidden md:flex items-center gap-2 text-xs text-slate-400">
              <span className="text-slate-300 font-medium">
                {completedLessonsCount}
              </span>
              <span>/</span>
              <span>{totalLessonsCount} 课时</span>
            </div>
            <div className="hidden md:block w-32 h-1.5 rounded-full bg-bg-elevated overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-brand-500 to-accent-500 transition-all duration-500"
                style={{ width: `${overallPercent}%` }}
              />
            </div>
            <span className="text-xs font-mono text-slate-300 tabular-nums w-9 text-right">
              {overallPercent}%
            </span>
          </div>
        </div>

        {/* 移动端二级导航 */}
        <div className="sm:hidden border-t border-bg-border/60">
          <div className="max-w-6xl mx-auto px-4 h-11 flex items-center gap-1 text-sm overflow-x-auto">
            <HeaderLink to="/" end>
              首页
            </HeaderLink>
            <HeaderLink to="/courses">课程目录</HeaderLink>
            <HeaderLink to="/history">学习历史</HeaderLink>
            <HeaderLink to="/about">关于</HeaderLink>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
          <Outlet />
        </div>
      </main>

      <footer className="border-t border-bg-border/60 py-6 text-center text-xs text-slate-500">
        <div className="max-w-6xl mx-auto px-4">
          <p>
            Cursor 101 · 学习进度自动保存在本机浏览器中（localStorage），可随时关闭页面再回来。
          </p>
        </div>
      </footer>
    </div>
  );
}

function HeaderLink({
  to,
  end,
  children,
}: {
  to: string;
  end?: boolean;
  children: React.ReactNode;
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        classNames(
          "px-3 py-1.5 rounded-lg transition whitespace-nowrap",
          isActive
            ? "text-white bg-bg-elevated border border-bg-border"
            : "text-slate-400 hover:text-white hover:bg-bg-elevated/60",
        )
      }
    >
      {children}
    </NavLink>
  );
}

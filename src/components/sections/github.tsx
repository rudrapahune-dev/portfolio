"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Github, Star, GitFork, ArrowUpRight, RotateCw } from "lucide-react";
import { siteConfig } from "@/config/site";
import { editorialEase, viewportOnce } from "@/lib/motion";

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
}

interface GitHubProfile {
  login: string;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
  bio: string | null;
}

export function GitHubSection() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchGitHub = useCallback(async () => {
    try {
      const [profileRes, reposRes] = await Promise.all([
        fetch("/api/github?type=profile"),
        fetch("/api/github?type=repos"),
      ]);

      if (profileRes.ok) {
        setProfile(await profileRes.json());
      }
      if (reposRes.ok) {
        setRepos(await reposRes.json());
      }
    } catch (e) {
      console.error("Error loading GitHub data:", e);
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    fetchGitHub();
  }, [fetchGitHub]);

  const handleRefresh = () => {
    setIsRefreshing(true);
    fetchGitHub();
  };

  return (
    <section id="github" className="px-5 sm:px-8 lg:px-12 py-16 md:py-20 border-b border-[var(--border-subtle)] bg-surface/60">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[var(--border-subtle)]">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--accent-light)] font-semibold block mb-2">
              Open Source Index / Live GitHub Feed
            </span>
            <div className="flex items-center gap-3 flex-wrap">
              <h3 className="font-heading font-bold text-2xl sm:text-3xl tracking-tight text-foreground dark:text-white">
                @{profile?.login || "rudrapahune-dev"}
              </h3>
              {profile && (
                <span className="font-mono text-xs text-muted">
                  ({profile.public_repos} Public Repos • {profile.followers} Followers)
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="inline-flex items-center gap-1.5 px-3 py-2 border border-[var(--border-subtle)] bg-background text-foreground hover:border-[var(--accent-light)] transition-colors font-mono text-[11px] uppercase tracking-wider cursor-pointer disabled:opacity-50"
              aria-label="Refresh GitHub data"
            >
              <RotateCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
              <span>Sync</span>
            </button>

            <a
              href={profile?.html_url || siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-foreground text-background border border-foreground hover:bg-[#5F2E1B] hover:border-[#5F2E1B] hover:text-white transition-colors font-mono text-[11px] uppercase tracking-wider"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Profile</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {loading ? (
          <div className="divide-y divide-[var(--border-subtle)]">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="py-5 flex items-center justify-between animate-pulse">
                <div className="h-4 w-48 bg-foreground/10" />
                <div className="h-3 w-24 bg-foreground/10 hidden sm:block" />
              </div>
            ))}
          </div>
        ) : repos.length > 0 ? (
          <div className="divide-y divide-[var(--border-subtle)]">
            {repos.map((repo, idx) => (
              <motion.a
                key={repo.id}
                href={repo.html_url}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -8 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={viewportOnce}
                transition={{ duration: 0.35, delay: idx * 0.04, ease: editorialEase }}
                className="group py-5 flex flex-col md:flex-row md:items-center justify-between gap-3 hover:bg-surface-secondary/70 px-3 -mx-3 transition-colors"
              >
                <div className="flex items-baseline gap-4 min-w-0">
                  <span className="font-mono text-[11px] text-[var(--accent-light)] w-6 shrink-0">
                    0{idx + 1}
                  </span>
                  <div className="min-w-0">
                    <h4 className="font-heading font-semibold text-base sm:text-lg text-foreground group-hover:translate-x-1 transition-transform inline-flex items-center gap-2">
                      <span>{repo.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent-light)] opacity-0 group-hover:opacity-100 transition-opacity" />
                    </h4>
                    <p className="text-xs sm:text-sm text-muted truncate max-w-2xl mt-0.5">
                      {repo.description || "Repository source code and engineering documentation."}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 pl-10 md:pl-0 font-mono text-[11px] text-muted shrink-0">
                  <span className="uppercase tracking-wider text-foreground/80">
                    {repo.language || "Code"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Star className="w-3 h-3 text-[var(--accent-light)]" />
                    {repo.stargazers_count}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <GitFork className="w-3 h-3" />
                    {repo.forks_count}
                  </span>
                </div>
              </motion.a>
            ))}
          </div>
        ) : (
          <div className="py-10 text-center font-mono text-xs text-muted">
            Unable to load repositories right now. Visit{" "}
            <a
              href={siteConfig.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="underline text-foreground"
            >
              github.com/rudrapahune-dev
            </a>
            .
          </div>
        )}
      </div>
    </section>
  );
}

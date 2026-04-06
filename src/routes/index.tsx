import { Navigate, useSearchParams } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Repos from "../pages/Repos";
import CreatePull from "../components/CreatePullRequest";
import CreateIssue from "../components/CreateIssue";
import IssuesList from "../components/IssuesList";
import CreatePullRequest from "../components/CreatePullRequest";
import PullRequests from "../components/PullRequests";

const OauthSuccess = () => {
  const [search] = useSearchParams();
  const token = search.get("g_token");
  if (token) {
    localStorage.setItem("access_token", token);
  }
  if (!token) {
    return <Navigate to="/login" replace />;
  }
  if (token) {
    return <Navigate to="/home" replace />;
  }

  return null;
};

export const PrivateRoutes = [
  {
    id: 1,
    path: "home",
    element: <Home />,
  },
  {
    id: 2,
    path: "repos",
    element: <Repos />,
  },
  {
    id: 3,
    path: "create-issue/:owner/:repo",
    element: <CreateIssue />,
  },
  {
    id: 4,
    path: "create-pull-request/:owner/:repo",
    element: <CreatePullRequest />,
  },
  {
    id: 5,
    path: "pull-request-lists/:owner/:repo",
    element: <PullRequests />,
  },
  {
    id: 6,
    path: "issues/:owner/:repo",
    element: <IssuesList />,
  },
];

export const PublicRoutes = [
  {
    id: 1,
    path: "login",
    element: <Login />,
  },

  {
    id: 2,
    path: "oauth_success",
    element: <OauthSuccess />,
  },
];

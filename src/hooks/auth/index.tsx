import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  createIssues,
  createPullRequest,
  createRepo,
  getRepos,
  getUser,
} from "../../service/api";
import toast from "react-hot-toast";

type AuthContexType = {
  user: any;
  isUserLoading: boolean;
  mutateCreateRepo: any;
  mutateCreateIssues: any;
  mutateCreatePullRequest:any
  token:string
};

const AuthContext = createContext<AuthContexType>({});

const useAuthProvider = () => {
  const [token, setToken] = useState<string | null>(null);
  const queryClient = useQueryClient();
  const { data: user = [], isLoading: isUserLoading } = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      if (token) {
        const res = await getUser({ token });

        return res;
      }
    },
    enabled: !!token,
  });

  const { data: repos = [] } = useQuery({
    queryKey: ["repos"],
    queryFn: async () => {
      if (token) {
        const res = await getRepos({ token });
        return res;
      }
    },
    enabled: !!token,
  });
  const { mutate: mutateCreateRepo } = useMutation({
    mutationFn: ({ params, data }: any) => createRepo(params, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [repos],
      });

      toast.success("Repository created successfully");
    },
    onError: () => {},
  });
  const { mutate: mutateCreateIssues } = useMutation({
    mutationFn: ({ params, owner, repo, data }: any) => {
      return createIssues(params, owner, repo, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["issues"],
      });
      toast.success("Issues created successfully");
    },
    onError: () => {},
  });

   const { mutate: mutateCreatePullRequest } = useMutation({
    mutationFn: ({ params, owner, repo, data }: any) => {
      return createPullRequest(params, owner, repo, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["pull-requests"],
      });
      toast.success("Pull request created successfully");
    },
    onError: () => {},
  });

  useEffect(() => {
    const aceesToken = localStorage.getItem("access_token");
    if (aceesToken) {
      setToken(aceesToken);
    }
  }, []);

  return {
    user,
    repos,
    isUserLoading,
    mutateCreateRepo,
    mutateCreateIssues,
    mutateCreatePullRequest,
    token,
  };
};

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const auth = useAuthProvider();

  return <AuthContext.Provider value={auth}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be in the AuthContextProvider");
  }
  return context;
};

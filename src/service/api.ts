import axios from "axios";
import { env } from "../config/env";

export const getUser = async (params: any) => {
  const res = await axios.get(`${env.API_BASE_URL}/github/user`, {
    params: params,
  });
  return res.data;
};

export const getRepos = async (params: any) => {
  const res = await axios.get(`${env.API_BASE_URL}/github/user/repos`, {
    params: params,
  });
  return res.data;
};

export const createRepo = async (params: any, data: any) => {
  const res = await axios.post(`${env.API_BASE_URL}/github/user/repos`, data, {
    params: params,
  });
  return res.data;
};

export const createIssues = async (
  params: any,
  owner: string,
  repo: string,
  data: any,
) => {
  const res = await axios.post(
    `${env.API_BASE_URL}/github/repos/${owner}/${repo}/issues`,
    data,
    {
      params: params,
    },
  );
  return res.data;
};

export const getIssues = async (
  params: any,
  owner: string,
  repo: string,
) => {
  const res = await axios.get(
    `${env.API_BASE_URL}/github/repos/${owner}/${repo}/issues`,
    {
      params: params,
    },
  );
  return res.data;
};

export const createPullRequest = async (
  params: any,
  owner: string,
  repo: string,
  data: any,
) => {
  const res = await axios.post(
    `${env.API_BASE_URL}/github/repos/${owner}/${repo}/pulls`,
    data,
    {
      params: params,
    },
  );
  return res.data;
};

export const getPullRequests = async (
  params: any,
  owner: string,
  repo: string,
) => {
  const res = await axios.get(
    `${env.API_BASE_URL}/github/repos/${owner}/${repo}/pulls`,
    {
      params: params,
    },
  );
  return res.data;
};

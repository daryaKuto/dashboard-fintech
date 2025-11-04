declare namespace Express {
  interface Request {
    user: {
      email: string;
      sub: string;
      name: string;
    };
  }
}

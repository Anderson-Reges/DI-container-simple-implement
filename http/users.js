export const UsersController = (res, container) => {
  try {
    const useCase = container.resolve(ListUsersUseCase);
    const users = useCase.execute();

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ users }, null, 2));
    return;
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: String(err?.message ?? err) }, null, 2));
    return;
  }
}
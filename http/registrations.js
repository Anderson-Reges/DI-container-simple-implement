export const RegistrationController = (res, container) => {
  try {
    const registrations = container.listRegistrations();

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ count: registrations.length, registrations }, null, 2));
    return;
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: String(err?.message ?? err) }, null, 2));
    return;
  }
}
import { TransientProbe } from "../../application/repositories/transient.probe.repository.js"
import { UserRepository } from "../../application/repositories/user.repository.js"
import { ListUsersUseCase } from "../../application/usecases/list-users.js"
import { Logger } from "../logger.js"
import { Container } from "./container.js"

export const registerGlobalContainer = () => {
  const container = new Container()

  container.register(Logger, { singleton: true });
  container.register(ListUsersUseCase, { singleton: true });
  container.register(UserRepository, { singleton: true });
  container.register(TransientProbe, { singleton: false });

  return container
}
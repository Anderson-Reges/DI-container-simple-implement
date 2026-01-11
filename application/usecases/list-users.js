import { UserRepository } from "../repositories/user.repository.js"
import { Logger } from "../../infra/logger.js"

export class ListUsersUseCase {
  static deps = [UserRepository, Logger]

  constructor(userRepository, logger) {
    this.userRepository = userRepository
    this.logger = logger
  }

  execute() {
    this.logger.log("Buscando usuários...")
    return this.userRepository.findAll()
  }
}
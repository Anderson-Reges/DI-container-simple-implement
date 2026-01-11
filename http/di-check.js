import { TransientProbe } from "../application/repositories/transient.probe.repository.js";
import { UserRepository } from "../application/repositories/user.repository.js";
import { ListUsersUseCase } from "../application/usecases/list-users.js";
import { Logger } from "../infra/logger.js";

export const DICheckController = (res, container) => {
  try {
    const logger1 = container.resolve(Logger);
    const logger2 = container.resolve(Logger);

    const repo1 = container.resolve(UserRepository);
    const repo2 = container.resolve(UserRepository);

    const uc1 = container.resolve(ListUsersUseCase);
    const uc2 = container.resolve(ListUsersUseCase);

    const p1 = container.resolve(TransientProbe);
    const p2 = container.resolve(TransientProbe);

    const singletonChecks = {
      Logger: logger1 === logger2,
      UserRepository: repo1 === repo2,
      ListUsersUseCase: uc1 === uc2,
    };

    const wiringChecks = {
      useCaseHasLogger: uc1.logger === logger1,
      useCaseHasRepository: uc1.userRepository === repo1,
    };

    const transientChecks = {
      TransientProbe: p1 !== p2,
    };

    const allSingletonOk = Object.values(singletonChecks).every(Boolean);
    const allWiringOk = Object.values(wiringChecks).every(Boolean);
    const allTransientOk = Object.values(transientChecks).every(Boolean);

    const payload = {
      allOk: allSingletonOk && allWiringOk && allTransientOk,
      singletonChecks,
      wiringChecks,
      transientChecks,
      transientProof: {
        ids: [p1.id, p2.id],
        sameInstance: p1 === p2,
      },
      sampleRun: {
        users: uc1.execute(),
      },
      expectations: {
        allSingletonChecks_shouldBeTrue: true,
        allWiringChecks_shouldBeTrue: true,
        allTransientChecks_shouldBeTrue: true,
      },
    };

    res.statusCode = 200;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify(payload, null, 2));
    return;
  } catch (err) {
    res.statusCode = 500;
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ error: String(err?.message ?? err) }, null, 2));
    return;
  }
}
export default function Inject(token) {
  return function (target, _propertyKey, parameterIndex) {
    if (!target.constructor.__dependencies__) {
      target.constructor.__dependencies__ = []
    }

    target.constructor.__dependencies__[parameterIndex] = token
  }
}


// Simulando @Inject(UserRepository)
// Inject(UserRepository)(UserService.prototype, null, 0)
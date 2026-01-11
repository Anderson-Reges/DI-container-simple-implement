export default function Injectable(token) {
  return function (target) {
    const key = token || target
    container.register(key, target)
  }
}


// Injectable()(UserService)

export class Container {
  constructor() {
    this.registry = new Map()
    this.singletons = new Map()
  }

  register(token, { singleton = false } = {}) {
    this.registry.set(token, {
      useClass: token,
      singleton
    })
  }

  resolve(token) {
    const entry = this.registry.get(token)

    if (!entry) {
      throw new Error(`Dependência não registrada`)
    }

    if (entry.singleton) {
      if (!this.singletons.has(token)) {
        this.singletons.set(token, this.createInstance(entry.useClass))
      }
      return this.singletons.get(token)
    }

    return this.createInstance(entry.useClass)
  }

  createInstance(ClassRef) {
    const deps = ClassRef.deps || []
    const resolvedDeps = deps.map(dep => this.resolve(dep))
    return new ClassRef(...resolvedDeps)
  }

  listRegistrations() {
    return Array.from(this.registry.entries()).map(([token, entry]) => ({
      tokenName: token?.name ?? String(token),
      useClassName: entry?.useClass?.name ?? String(entry?.useClass),
      singleton: Boolean(entry?.singleton),
      instantiatedSingleton: this.singletons.has(token),
    }))
  }
}


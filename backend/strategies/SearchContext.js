class SearchContext {

  constructor(strategy) {
    this.strategy = strategy;
  }

  search(units, value) {
    return this.strategy.search(units, value);
  }
}

module.exports = SearchContext;
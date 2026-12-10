class SearchByLocationStrategy {
  search(units, location) {
    return units.filter(
      unit => unit.location === location
    );
  }
}

module.exports = SearchByLocationStrategy;
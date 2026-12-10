class SearchBySizeStrategy {
  search(units, size) {
    return units.filter(
      unit => unit.unitSize === size
    );
  }
}

module.exports = SearchBySizeStrategy;
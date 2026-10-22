// Base class for the screen logic ported from the design files.
//
// It mirrors the design runtime's contract exactly: `setState` merges the
// patch into `this.state` synchronously (so code can read the new state on
// the next line), then asks the host component to re-render. `renderVals()`
// returns the flat object the view renders against.
export class DCLogic {
  constructor(props) {
    this.props = props || {};
    this.state = {};
    this.__host = null;
  }

  setState(update, cb) {
    if (this.__host) this.__host.__setLogicState(update, cb);
  }

  forceUpdate() {
    if (this.__host) this.__host.forceUpdate();
  }

  componentDidMount() {}

  componentDidUpdate() {}

  componentWillUnmount() {}

  renderVals() {
    return {};
  }
}

export default DCLogic;

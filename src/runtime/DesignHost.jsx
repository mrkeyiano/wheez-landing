import React from 'react';

// Hosts one logic class + view pair. Behaves like the design runtime's
// component wrapper: the logic instance owns the state, the host only
// re-renders and forwards lifecycle calls.
export class DesignHost extends React.Component {
  constructor(props) {
    super(props);
    this.state = { v: 0, error: null };
    const { logic: Logic } = props;
    this.logic = new Logic(this.userProps());
    this.logic.__host = this;
  }

  static getDerivedStateFromError(e) {
    return { error: e instanceof Error && e.message ? e.message : String(e) };
  }

  componentDidCatch(e, info) {
    console.error('[wheez] render error:', e, info?.componentStack || '');
  }

  userProps() {
    // eslint-disable-next-line no-unused-vars
    const { logic, view, ...rest } = this.props;
    return rest;
  }

  __setLogicState(update, cb) {
    const prev = this.logic.state;
    const patch = typeof update === 'function' ? update(prev) : update;
    this.logic.state = { ...prev, ...patch };
    this.setState((s) => ({ v: s.v + 1 }), cb);
  }

  componentDidMount() {
    try {
      this.logic.componentDidMount();
    } catch (e) {
      console.error(e);
    }
  }

  componentDidUpdate(prevProps) {
    this.logic.props = this.userProps();
    try {
      this.logic.componentDidUpdate(prevProps);
    } catch (e) {
      console.error(e);
    }
  }

  componentWillUnmount() {
    try {
      this.logic.componentWillUnmount();
    } catch (e) {
      console.error(e);
    }
  }

  render() {
    if (this.state.error) {
      return (
        <div style={{ padding: 24, fontFamily: 'ui-monospace, monospace', color: '#b00020' }}>
          Something went wrong. Please reload the page.
        </div>
      );
    }
    const props = this.userProps();
    this.logic.props = props;
    const vals = { ...props, ...(this.logic.renderVals() || {}) };
    const View = this.props.view;
    return <div className="sc-host">{View(vals)}</div>;
  }
}

export default DesignHost;

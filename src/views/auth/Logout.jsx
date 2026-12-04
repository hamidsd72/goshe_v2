// Migrated from views/auth/Logout.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, text, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'LogoutPage',
  data() {
    return {
      logoutE: ''
    };
  },
  mounted() {
    this.$store.state.runAnimation = false;
  },
  methods: {
    doLogout() {
      axios.post('/api/auth/token/logout/').then(response => {
        void 0;
        this.$store.commit("logout");
        this.$router.push("/login");
      }).catch(e => {
        void 0;
        this.logoutE = e.response.data.detail;
      });
    }
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "Logout m-5"
  }, false, element("h3", {
    "className": "d-none d-lg-block"
  }, false, "برای خروج کلیک کنید"), element("h6", {
    "className": "d-lg-none"
  }, false, "برای خروج کلیک کنید"), element("br", {}, false), ctx.logoutE ? element("div", {
    "className": "alert alert-danger"
  }, false, text(ctx.logoutE)) : null, element("button", {
    "className": "btn btn-danger",
    "onClick": $event => {
      ctx.doLogout?.($event);
    }
  }, false, "خروج"))), props, options);
}

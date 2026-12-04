// Migrated from views/Callback.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
const options = {
  name: 'CallbackPage',
  mounted() {
    axios.post('payment_verify/', {
      id: this.$route.params.id
    }).then(response => {
      if (response.data.authorLink) {
        this.$router.push(response.data.authorLink);
      } else {
        this.$router.push("/dashboard");
      }
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  return inheritAttrs(React.createElement(React.Fragment, null, element("div", {
    "className": "Callback container mt-5 text-dark"
  }, false)), props, options);
}

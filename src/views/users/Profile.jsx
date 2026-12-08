// Migrated from views/users/Profile.vue. React rendering; legacy behavior retained for phase one.
import React from 'react';
import { usePage, element, resolve, inheritAttrs } from '@/migration/runtime.jsx';
import axios from 'axios';
import Profiles from "@/components/Profile.jsx";
import { consultantTitle, usePageTitle } from '@/seo/pageTitle.js';
const options = {
  name: 'ProfilePage',
  components: {
    Profiles
  },
  data() {
    return {
      item: {},
      category: {},
      comment: {},
      numbers: {},
      meUnmber: '',
      itemNotFounf: true,
      allow: true,
      follow: false,
      auth_user: null,
      amount: null,
      activeCallLog: 0
    };
  },
  mounted() {
    this.$store.state.runAnimation = true;
    this.$store.state.filter = false;
    axios.get('/category/').then(response => {
      this.category = response.data.results;
    });
    axios.get(`author/${this.$route.params.id}/`).then(response => {
      axios.get(`ActiveCallLog/?authorId=${this.$route.params.id}`).then(response => {
        this.activeCallLog = response.data.results.length;
      }).catch(e => void 0);
      this.item = response.data;
      this.itemNotFounf = false;
      let userId = response.data.userId.id;
      axios.get(`/comment/?authorId=${response.data.userId.id}`).then(response => this.comment = response.data.results);
      axios.get('/api/auth/users/me/').then(response => {
        if (response.data.id == userId) {
          this.allow = false;
        }
        this.auth_user = response.data.id;
        this.meUnmber = response.data.username;
        axios.get(`/createfollower/?userId=${response.data.id}&followId=${userId}`).then(response => {
          if (response.data.results.length) {
            this.follow = true;
          }
        });
        axios.get(`/comment/?userId=${response.data.id}&?authorId=${userId}`).then(response => {
          void 0;
        });
        axios.get('numbers/').then(response => {
          if (response.data.results.length) {
            this.numbers = response.data.results;
          }
        });
        axios.get(`amount-user/${response.data.id}/`).then(response => {
          localStorage.setItem("amount", response.data.amount);
          this.$store.state.amount = response.data.amount;
          this.amount = response.data.amount;
        });
      }).catch(e => void 0);
    }).catch(e => void 0).finally(() => this.$store.state.runAnimation = false);
  }
};
export { options };
export default function Page(props) {
  const ctx = usePage(options, props);
  usePageTitle(consultantTitle(ctx.item?.userId));
  return inheritAttrs(React.createElement(React.Fragment, null, !ctx.$store.state.runAnimation ? element("div", {
    "className": "Profile container my-3 pt-lg-4"
  }, false, element(resolve(options, "Profiles"), {
    "item": ctx.item,
    "category": ctx.category,
    "comment": ctx.comment,
    "numbers": ctx.numbers,
    "itemNotFounf": ctx.itemNotFounf,
    "allow": ctx.allow,
    "follow": ctx.follow,
    "meUnmber": ctx.meUnmber,
    "auth_user": ctx.auth_user,
    "amount": ctx.amount,
    "activeCallLog": ctx.activeCallLog
  }, true)) : null), props, options);
}

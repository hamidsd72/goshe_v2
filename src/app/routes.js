// import Home               from '../views/Home.vue'
import Callback from "@/views/Callback.jsx";
import PaystarResult from "@/views/PaystarResult.jsx";
import Categury from "@/views/Categury.jsx";
import ShowCategury from "@/views/ShowCategury.jsx";
import About from "@/views/About.jsx";
import Profile from "@/views/users/Profile.jsx";
import Login from "@/views/auth/Login.jsx";
import Register from "@/views/auth/Register.jsx";
import Logout from "@/views/auth/Logout.jsx";
import Dashboard from "@/views/users/Dashboard.jsx";
import Revenue from "@/views/users/Revenue.jsx";
import Author from "@/views/authors/Author.jsx";
import CompleteProfile from "@/views/authors/CompleteProfile.jsx";
import Connection from "@/views/users/Connection.jsx";
import ShowConnection from "@/views/users/ShowConnection.jsx";
import Notification from "@/views/users/Notification.jsx";
import Transaction from "@/views/users/Transaction.jsx";
import CallLog from "@/views/users/CallLog.jsx";
import TransactionCreate from "@/views/users/TransactionCreate.jsx";
// import Blog               from '../views/posts/Blog.vue'
// import ShowBlog           from '../views/posts/ShowBlog.vue'
// import Blog               from '../views/posts/Blog.vue'
// import ShowBlog           from '../views/posts/ShowBlog.vue'
import CreatePost from "@/views/posts/CreatePost.jsx";
import Ticket from "@/views/Ticket.jsx";
import Provision from "@/views/Provision.jsx";
import Index from "@/views/admin/Index.jsx";
import AuthorDetail from "@/views/admin/AuthorDetail.jsx";
import UserDetail from "@/views/admin/UserDetail.jsx";
import Accounting from "@/views/admin/Accounting.jsx";
import Questions from "@/views/Questions.jsx";
import Pwa from "@/views/Pwa.jsx";
import ExamIndex from "@/views/exam/Index.jsx";
import ExamCreate from "@/views/exam/Create.jsx";
import ExamShow from "@/views/exam/Show.jsx";
import VisitExam from "@/views/exam/Visit.jsx";
import UsersExam from "@/views/exam/UsersExam.jsx";
import VisitIndex from "@/views/visit/Index.jsx";
import VisitShow from "@/views/visit/Show.jsx";
import MyReservations from "@/views/visit/MyReservations.jsx";
import LegacyHome from '@/views/Home.jsx';
import Blog from '@/views/posts/Blog.jsx';
import ShowBlog from '@/views/posts/ShowBlog.jsx';
export const routes = [...[{
  path: '/',
  name: 'Home',
  component: Pwa
}, {
  path: '/questions',
  name: 'Questions',
  component: Questions
}, {
  path: '/provision',
  name: 'Provision',
  component: Provision
}, {
  path: '/ticket',
  name: 'ticket',
  component: Ticket,
  meta: {
    loginRequired: true
  }
}, {
  path: '/callback/:id',
  name: 'paymentcallback',
  component: Callback
}, {
  path: '/payment/result',
  name: 'PaystarResult',
  component: PaystarResult
}, {
  path: '/category',
  name: 'Category',
  component: Categury
}, {
  path: '/showcategury/:slug',
  name: 'ShowCategury',
  component: ShowCategury
}, {
  path: '/profile/:id/:fullname',
  name: 'Profile',
  component: Profile
}, {
  path: '/consolation-profile/:category/:id/:fullname',
  name: 'ConsolationProfile',
  component: Profile
}, {
  path: '/about',
  name: 'About',
  component: About
}, {
  path: '/login',
  name: 'Login',
  component: Login,
  meta: {
    loginRedirect: true
  }
}, {
  path: '/register',
  name: 'Register',
  component: Register,
  meta: {
    loginRedirect: true
  }
}, {
  path: '/logout',
  name: 'Logout',
  component: Logout,
  meta: {
    loginRequired: true
  }
}, {
  path: '/dashboard',
  name: 'Dashboard',
  component: Dashboard,
  meta: {
    loginRequired: true
  }
}, {
  path: '/uptoauthor',
  name: 'Author',
  component: Author,
  meta: {
    loginRequired: true
  }
}, {
  path: '/complete-profile',
  name: 'CompleteConsultantProfile',
  component: CompleteProfile,
  meta: {
    loginRequired: true
  }
}, {
  path: '/connection',
  name: 'Connection',
  component: Connection,
  meta: {
    loginRequired: true
  }
}, {
  path: '/callLog',
  name: 'CallLog',
  component: CallLog,
  meta: {
    loginRequired: true
  }
}, {
  path: '/revenue',
  name: 'Revenue',
  component: Revenue,
  meta: {
    loginRequired: true
  }
}, {
  path: '/showconnection/:id/:requestUser',
  name: 'ShowConnection',
  component: ShowConnection,
  meta: {
    loginRequired: true
  }
}, {
  path: '/notification',
  name: 'Notification',
  component: Notification,
  meta: {
    loginRequired: true
  }
}, {
  path: '/transaction',
  name: 'Transaction',
  component: Transaction,
  meta: {
    loginRequired: true
  }
}, {
  path: '/transaction/create/',
  name: 'TransactionCreate',
  component: TransactionCreate,
  meta: {
    loginRequired: true
  }
}, {
  path: '/create-article/',
  name: 'CreatePost',
  component: CreatePost,
  meta: {
    loginRequired: true
  }
}, {
  path: '/exam/:id',
  name: 'ExamIndex',
  component: ExamIndex,
  meta: {
    loginRequired: true
  }
}, {
  path: '/exam/create',
  name: 'ExamCreate',
  component: ExamCreate,
  meta: {
    loginRequired: true
  }
}, {
  path: '/exam/:id/:slug',
  name: 'ExamShow',
  component: ExamShow,
  meta: {
    loginRequired: true
  }
}, {
  path: '/exam/visit/:id/:slug',
  name: 'VisitExam',
  component: VisitExam,
  meta: {
    loginRequired: true
  }
}, {
  path: '/users/exam/visit/:id/:slug/:userId',
  name: 'UsersExam',
  component: UsersExam,
  meta: {
    loginRequired: true
  }
}, {
  path: '/my-reservations',
  name: 'MyReservations',
  component: MyReservations,
  meta: {
    loginRequired: true
  }
}, {
  path: '/visits/:id/:fullname',
  name: 'VisitIndex',
  component: VisitIndex,
  meta: {
    loginRequired: true
  }
}, {
  path: '/visits/show/:id',
  name: 'VisitShow',
  component: VisitShow,
  meta: {
    loginRequired: true
  }
}, {
  path: '/admin',
  name: 'Index',
  component: Index,
  meta: {
    loginRequired: true
  }
}, {
  path: '/admin/accounting',
  alias: '/revenue/admin/accounting',
  name: 'AdminAccounting',
  component: Accounting,
  meta: {
    loginRequired: true
  }
}, {
  path: '/admin/user-author/:id',
  name: 'AuthorDetail',
  component: AuthorDetail,
  meta: {
    loginRequired: true
  }
}, {
  path: '/admin/user/:id',
  name: 'UserDetail',
  component: UserDetail,
  meta: {
    loginRequired: true
  }
}],{path:"/home",name:"LegacyHome",component:LegacyHome},{path:"/blog",name:"Blog",component:Blog},{path:"/blog/:id/:slug",name:"ShowBlog",component:ShowBlog}];

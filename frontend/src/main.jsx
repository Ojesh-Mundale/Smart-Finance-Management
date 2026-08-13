import React,{useEffect,useState} from 'react';import{createRoot}from'react-dom/client';import{BrowserRouter,useNavigate,useLocation,Routes,Route}from'react-router-dom';import axios from'axios';import{LayoutDashboard,ArrowDownToLine,ArrowUpFromLine,WalletCards,ChartNoAxesCombined,Landmark,LogOut,Plus,X}from'lucide-react';import{PieChart,Pie,Cell,ResponsiveContainer,BarChart,Bar,XAxis,YAxis,Tooltip}from'recharts';import'./styles.css';
const api=axios.create({baseURL:'/api',withCredentials:true});const money=x=>'₹'+Number(x||0).toLocaleString('en-IN',{maximumFractionDigits:2});const links=[['Dashboard','/',LayoutDashboard],['Income','/income',ArrowDownToLine],['Expenses','/expenses',ArrowUpFromLine],['Budgets','/budgets',WalletCards],['Stocks','/stocks',ChartNoAxesCombined],['Mutual Funds','/mutual-funds',Landmark],['SIPs','/sip',Landmark]];
export function Shell({children,user,setUser}){let nav=useNavigate(),loc=useLocation();return <div className="shell"><aside><div className="brand"><i>◈</i> Ledgerly</div><p className="eyebrow">YOUR MONEY, CLEARER</p>{links.map(([n,p,I])=><button className={loc.pathname===p?'active':''} onClick={()=>nav(p)} key={p}><I size={18}/>{n}</button>)}<div className="sideBottom"><div className="avatar">{user?.name?.[0]||'U'}</div><span>{user?.name||'Account'}</span><button onClick={async()=>{await api.post('/auth/logout');setUser(null);nav('/login')}}><LogOut size={18}/></button></div></aside><main><header><div><p className="eyebrow">PERSONAL FINANCE</p><h1>{links.find(x=>x[1]===loc.pathname)?.[0]||'Overview'}</h1></div><div className="date">● Live overview</div></header>{children}</main></div>}
export function Auth({register,setUser}){let nav=useNavigate(),[form,setForm]=useState({name:'',email:'',password:''}),[err,setErr]=useState(''),submit=async e=>{e.preventDefault();try{if(register)await api.post('/auth/register',form);let r=await api.post('/auth/login',form);setUser(r.data.data);nav('/')}catch(e){setErr(e.response?.data?.error||'Something went wrong')}};return <div className="auth"><section><div className="brand"><i>◈</i> Ledgerly</div><h1>{register?'Create your space':'Welcome back'}</h1><p>Thoughtful money management, without the clutter.</p><form onSubmit={submit}>{register&&<label>Full name<input required onChange={e=>setForm({...form,name:e.target.value})}/></label>}<label>Email<input required type="email" onChange={e=>setForm({...form,email:e.target.value})}/></label><label>Password<input required type="password" onChange={e=>setForm({...form,password:e.target.value})}/></label>{err&&<div className="error">{err}</div>}<button className="primary">{register?'Create account':'Sign in'} <span>→</span></button></form><button className="link" onClick={()=>nav(register?'/login':'/register')}>{register?'Already have an account? Sign in':'New here? Create an account'}</button></section><aside><div className="orb"/><p>BUILD A CALMER<br/>FINANCIAL LIFE</p><small>Track · Plan · Grow</small></aside></div>}
export function Dashboard(){let[d,setD]=useState(),[insight,setInsight]=useState('');useEffect(()=>{api.get('/dashboard').then(r=>setD(r.data.data));api.get('/dashboard/insights').then(r=>setInsight(r.data.data.insight))},[]);if(!d)return <div className="loading">Loading your financial picture…</div>;let cards=[['Total balance',d.currentBalance,'Cash on hand'],['Total invested',d.totalInvested,'Across your portfolio'],['Portfolio value',d.portfolioValue,'Current market value'],['Total profit',d.profitLoss,'Investment performance'],['Savings rate',d.savingsRate+'%','Of total income']];let alloc=Object.entries(d.allocation).map(([name,value])=>({name,value:Number(value)}));let cats=Object.entries(d.categorySpending).map(([name,value])=>({name,value:Number(value)}));return <><div className="metrics">{cards.map((c,i)=><article className={'metric m'+i} key={c[0]}><p>{c[0]}</p><h2>{i===4?c[1]:money(c[1])}</h2><small>{c[2]}</small></article>)}</div><section className="grid"><article className="panel wide"><div className="panelTitle"><h3>Income & spending</h3><span>This period</span></div><ResponsiveContainer width="100%" height={245}><BarChart data={[{name:'Overview',Income:+d.totalIncome,Expenses:+d.totalExpenses,Savings:+d.totalSavings}]}><XAxis dataKey="name"/><YAxis tickFormatter={v=>'₹'+v/1000+'k'}/><Tooltip formatter={v=>money(v)}/><Bar dataKey="Income" fill="#4f46e5" radius={6}/><Bar dataKey="Expenses" fill="#f97316" radius={6}/><Bar dataKey="Savings" fill="#14b8a6" radius={6}/></BarChart></ResponsiveContainer></article><article className="panel"><div className="panelTitle"><h3>Investment mix</h3></div><ResponsiveContainer width="100%" height={225}><PieChart><Pie data={alloc} dataKey="value" nameKey="name" innerRadius={55} outerRadius={85}>{alloc.map((x,i)=><Cell key={x.name} fill={['#4f46e5','#14b8a6','#f59e0b','#cbd5e1'][i]}/>)}</Pie><Tooltip/></PieChart></ResponsiveContainer><div className="legend">{alloc.map(x=><span key={x.name}>● {x.name} {x.value}%</span>)}</div></article><article className="panel"><div className="panelTitle"><h3>Expense categories</h3></div>{cats.length?<ResponsiveContainer width="100%" height={240}><BarChart data={cats} layout="vertical"><XAxis type="number" hide/><YAxis type="category" dataKey="name" width={80}/><Tooltip formatter={money}/><Bar dataKey="value" fill="#f97316" radius={6}/></BarChart></ResponsiveContainer>:<div className="empty">No expenses yet</div>}</article><article className="panel wide"><div className="panelTitle"><h3>Recent activity</h3><span>{d.recentTransactions.length} latest records</span></div><table><thead><tr><th>Description</th><th>Category</th><th>Date</th><th>Amount</th></tr></thead><tbody>{d.recentTransactions.map((x,i)=><tr key={i}><td>{x.source||x.description||'Transaction'}</td><td>{x.category||'Income'}</td><td>{x.date}</td><td className={x.category?'negative':'positive'}>{x.category?'-':'+'}{money(x.amount)}</td></tr>)}</tbody></table></article><article className="panel insight"><div className="panelTitle"><h3>✦ AI financial insights</h3><span>Ollama · Llama 3</span></div><p>{insight||'Preparing your insight…'}</p></article></section></>}
export function Resource({ type, title, fields }) {
  const [rows, setRows] = useState([]);
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);
  const [form, setForm] = useState({});
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const endpoint =
    '/' +
    (type === 'sip'
      ? 'investments/sip'
      : type === 'mutual-funds'
        ? 'investments/mutual-funds'
        : type === 'stocks'
          ? 'investments/stocks'
          : type);

  const load = async () => {
    try {
      const response = await api.get(endpoint);
      setRows(response.data.data || []);
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to load records.');
    }
  };

  useEffect(() => {
    load();
  }, [endpoint]);

  const save = async (event) => {
    event.preventDefault();
    setError('');

    try {
      if (edit) {
        await api.put(`${endpoint}/${edit.id}`, form);
      } else {
        await api.post(endpoint, form);
      }

      setOpen(false);
      setMsg('Saved successfully.');
      await load();
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to save the record.');
    }
  };

  const remove = async (id) => {
    try {
      await api.delete(`${endpoint}/${id}`);
      setMsg('Record deleted.');
      await load();
    } catch (err) {
      setError(err.response?.data?.error || 'Unable to delete the record.');
    }
  };

  return (
    <>
      <div className="toolbar">
        <p>Keep your {title.toLowerCase()} organized and up to date.</p>

        <button
          className="primary"
          onClick={() => {
            setForm({});
            setEdit(null);
            setError('');
            setOpen(true);
          }}
        >
          <Plus size={17} />
          Add {title.replace(/s$/, '')}
        </button>
      </div>

      {msg && <div className="success">{msg}</div>}
      {error && <div className="error">{error}</div>}

      <article className="panel tablePanel">
        <table>
          <thead>
            <tr>
              {fields.map((field) => (
                <th key={field}>{field.replaceAll('_', ' ')}</th>
              ))}
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {rows.length > 0 ? (
              rows.map((row) => (
                <tr key={row.id}>
                  {fields.map((field) => (
                    <td key={field}>
                      {field.includes('amount') ||
                      field.includes('price') ||
                      field.includes('nav')
                        ? money(row[field])
                        : row[field]}
                    </td>
                  ))}

                  <td>
                    <button
                      className="icon"
                      onClick={() => {
                        setEdit(row);
                        setForm(row);
                        setError('');
                        setOpen(true);
                      }}
                    >
                      Edit
                    </button>

                    <button
                      className="icon danger"
                      onClick={() => remove(row.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={fields.length + 1}>
                  <div className="empty">
                    Nothing here yet. Add your first record.
                  </div>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </article>

      {open && (
        <div className="modal">
          <form onSubmit={save}>
            <button
              type="button"
              className="close"
              onClick={() => setOpen(false)}
            >
              <X />
            </button>

            <h2>{edit ? 'Edit' : 'Add'} {title}</h2>

            {fields.map((field) => (
              <label key={field}>
                {field.replaceAll('_', ' ')}

                <input
                  required
                  type={
                    field.includes('date') || field === 'month'
                      ? 'date'
                      : field.includes('amount') ||
                          field.includes('price') ||
                          field.includes('nav') ||
                          field === 'units' ||
                          field === 'quantity' ||
                          field === 'sip_date' ||
                          field === 'installments'
                        ? 'number'
                        : 'text'
                  }
                  step="any"
                  value={form[field] || ''}
                  onChange={(event) =>
                    setForm({
                      ...form,
                      [field]: event.target.value,
                    })
                  }
                />
              </label>
            ))}

            <button className="primary" type="submit">
              Save record
            </button>
          </form>
        </div>
      )}
    </>
  );
}
function Root() {
  const [user, setUser] = useState(null);
  const nav = useNavigate();

  useEffect(() => {
    api
      .get('/profile')
      .then((response) => setUser(response.data.data))
      .catch(() => nav('/login'));
  }, [nav]);

  const fields = {
    income: ['source', 'amount', 'date', 'description'],
    expenses: ['category', 'amount', 'date', 'description'],
    budgets: ['category', 'amount', 'month'],
    stocks: ['symbol', 'company_name', 'quantity', 'buy_price', 'current_price'],
    'mutual-funds': ['fund_name', 'units', 'buy_nav', 'current_nav'],
    sip: [
      'fund_name',
      'monthly_amount',
      'start_date',
      'sip_date',
      'installments',
      'current_nav'
    ]
  };

  const page = (type, title) => (
    <Shell user={user} setUser={setUser}>
      <Resource type={type} title={title} fields={fields[type]} />
    </Shell>
  );

  return (
    <Routes>
      <Route path="/login" element={<Auth setUser={setUser} />} />
      <Route path="/register" element={<Auth register setUser={setUser} />} />

      <Route
        path="/"
        element={
          <Shell user={user} setUser={setUser}>
            <Dashboard />
          </Shell>
        }
      />

      <Route path="/income" element={page('income', 'Income')} />
      <Route path="/expenses" element={page('expenses', 'Expenses')} />
      <Route path="/budgets" element={page('budgets', 'Budgets')} />
      <Route path="/stocks" element={page('stocks', 'Stocks')} />
      <Route
        path="/mutual-funds"
        element={page('mutual-funds', 'Mutual Funds')}
      />
      <Route path="/sip" element={page('sip', 'SIP Investments')} />
    </Routes>
  );
}

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <Root />
  </BrowserRouter>
);
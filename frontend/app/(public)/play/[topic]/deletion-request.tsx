'use client';

export function DeletionRequest({index}:{index:number}){
  return <form className="player-request" onSubmit={event=>{
    event.preventDefault();
    const data=new FormData(event.currentTarget);
    const body=['Please delete my Investaplay account.','Login method: '+data.get('method'),'Account email or user ID: '+data.get('account'),data.get('notes')].join('\n');
    window.location.href='mailto:privacy@investaplay.com?subject=Investaplay%20Account%20Deletion%20Request&body='+encodeURIComponent(body);
  }}>
    <h2 id={'part-'+index}>Prepare your deletion request</h2>
    <p>This opens a draft in your email app. Review and send it there. Do not include a password, OTP or phone number.</p>
    <label>Login method<select name="method" required defaultValue=""><option value="">Select login method</option><option>Google Sign-In</option><option>Sign in with Apple</option><option>Guest Login</option></select></label>
    <label>Account email or Guest/User ID<input required name="account" maxLength={180}/></label>
    <label>Additional information (optional)<textarea name="notes" maxLength={500}/></label>
    <label><input type="checkbox" required/> I understand that deletion is permanent and some records may be retained as described above.</label>
    <button type="submit" className="button">Prepare deletion email</button>
  </form>;
}

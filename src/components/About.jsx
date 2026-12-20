import { Arrow } from './Icons';
import './About.css';

export default function About() {
  return <section className="section about paper" id="about">
    <div className="container about-grid">
      <div>
        <h2>Our studio</h2>
        <p>John Praison founded Elshadai Productions in Thoothukudi, Tamil Nadu, to help artists and churches share their faith through music and film.</p>
        <p>Record with us in the studio, invite the crew to your church, or send a demo from anywhere. We work remotely on arrangements, mixes and video edits.</p>
        <a className="text-link" href="#team">Meet the team <Arrow direction="down"/></a>
      </div>
      <dl>
        <div><dt>Projects</dt><dd>50+</dd></div>
        <div><dt>Churches served</dt><dd>15+</dd></div>
      </dl>
    </div>
  </section>;
}

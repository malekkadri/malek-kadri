import { site } from '@/lib/site'
import { projects } from '@/lib/projects'
import { experience } from '@/lib/experience'
import { education } from '@/lib/education'
import { technologyGroups } from '@/lib/technologies'
import type { Contribution } from '@/lib/github-contributions'

export type GuideAnswer={text:string;links:{label:string;href:string}[]}
type Entry=GuideAnswer&{title:string;tags:string[]}
const normalize=(value:string)=>value.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}+#]+/gu,' ').trim()
const stop=new Set('a an the of to is are was were what who which where how can could would do does did you your me my i about tell please with for and in on at le la les de des du un une et en pour sur quel quelle quels quelles est sont tu vous ton ta tes votre moi parle peux comment ou qui combien'.split(' '))
const words=(value:string)=>normalize(value).split(' ').filter(w=>w.length>1&&!stop.has(w))
export function answerPortfolio(question:string,contributions:Contribution[]):GuideAnswer{
  const q=normalize(question)
  const tokens=words(question)
  const entries:Entry[]=[
    {title:'Profile',tags:['name','who are you','profile','specialty','specialise','expertise','backend','specialite','profil','presentation','مهندس','تخصص','من انت'],text:site.name+' — '+site.title+'. Based in '+site.location+'. The portfolio focuses on secure business platforms, backend engineering and open-source contributions.',links:[{label:'About',href:'/about'},{label:'Expertise',href:'/expertise'}]},
    {title:'Contact',tags:['contact','email','mail','linkedin','hire','recruitment','recruiter','reach','job','cv','resume','recrutement','embauche','contacter','تواصل','عمل','سيرة'],text:'You can contact '+site.name+' using the portfolio contact page, LinkedIn or GitHub. For availability, relocation, compensation or a specific role, please contact him directly; the portfolio does not confirm those details.',links:[{label:'Contact',href:'/contact'},{label:'LinkedIn',href:site.linkedin},{label:'GitHub',href:site.github}]},
    {title:'Education',tags:['education','study','studied','degree','university','school','academy','formation','etudes','diplome','universite','ecole','دراسة','تعليم','جامعة'],text:education.map(e=>e.institution+' — '+e.degree+' ('+e.period+').').join('\n'),links:[{label:'Education / About',href:'/about'}]},
    {title:'Professional experience',tags:['experience','career','companies','company','employment','work history','worked','parcours','entreprises','carriere','خبرة','مسيرة'],text:experience.map(e=>e.company+' — '+e.role+' ('+e.period+').').join('\n'),links:[{label:'Experience',href:'/experience'}]},
    {title:'Projects',tags:['projects','portfolio','case studies','applications','projets','realisations','مشاريع'],text:'Featured work: '+projects.map(p=>p.name).join(', ')+'. Ask about a specific project for its architecture, role and outcome.',links:[{label:'All projects',href:'/work'}]},
    {title:'Technology stack',tags:['technologies','stack','skills','frameworks','languages','competences','outils','تقنيات','مهارات'],text:technologyGroups.map(g=>g.name+': '+g.technologies.join(', ')+'.').join('\n'),links:[{label:'Technology stack',href:'/stack'}]},
    {title:'Open source',tags:['open source','opensource','github contributions','contributions','pull requests','merged prs','ranking','contributeur','classement','مساهمات','مفتوح المصدر'],text:contributions.length?contributions.map(c=>c.label+': '+c.count+' merged PRs ('+c.detail+'; '+(c.live?'GitHub data, cached up to one hour':'November 2026 CV snapshot')+').').join('\n'):'Explore the public GitHub contribution history.',links:[{label:'GitHub profile',href:site.github},{label:'Open-source activity',href:'/#open-source'}]},
    ...education.map(e=>({title:e.institution,tags:[e.institution,e.degree],text:e.institution+' — '+e.degree+' ('+e.period+').',links:[{label:'Education',href:'/about'}]})),
    ...projects.map(p=>({title:p.name,tags:[p.name,p.slug,p.category],text:p.name+' — '+p.description+'\nRole: '+p.role+'\nStack: '+p.stack.join(', ')+'.\nApproach: '+p.solution+'\nOutcome: '+p.outcome,links:[{label:'Case study',href:'/work/'+p.slug}]})),
    ...experience.map(e=>({title:e.company,tags:[e.company,e.slug,e.role],text:e.company+' — '+e.role+' ('+e.period+').\n'+e.summary+'\n'+e.responsibilities.slice(0,3).join('\n'),links:[{label:'Experience',href:'/experience'}]})),
    ...technologyGroups.flatMap(group=>group.technologies.map(tech=>{
      const related=projects.filter(p=>p.stack.some(t=>normalize(t)===normalize(tech)||normalize(t).startsWith(normalize(tech)+' ')))
      const jobs=experience.filter(e=>e.technologies.some(t=>normalize(t)===normalize(tech)||normalize(t).startsWith(normalize(tech)+' ')))
      return {title:tech,tags:[tech],text:tech+' is listed in '+group.name+'. '+group.description+(related.length?'\nRelated projects: '+related.map(p=>p.name).join(', ')+'.':'')+(jobs.length?'\nListed in experience at: '+jobs.map(e=>e.company).join(', ')+'.':''),links:[{label:'Stack',href:'/stack'},...related.slice(0,2).map(p=>({label:p.name,href:'/work/'+p.slug}))]}
    })),
  ]
  if(/\b(salary|compensation|visa|relocation|availability|available|salaire|disponibilite|pretentions|relocation)\b/.test(q))return entries[1]
  if(!tokens.length)return {text:'Ask me about a project, technology, education, career or open-source contribution.',links:[]}
  const scored=entries.map((entry,index)=>{
    const title=normalize(entry.title)
    let score=0
    if(q===title)score+=120
    else if((' '+q+' ').includes(' '+title+' '))score+=45+title.split(' ').length*8
    for(const tag of entry.tags){
      const t=normalize(tag)
      if(t&&(' '+q+' ').includes(' '+t+' '))score+=t.includes(' ')?26:12
    }
    const vocabulary=new Set(words(entry.title+' '+entry.tags.join(' ')))
    score+=tokens.filter(w=>vocabulary.has(w)).length*5
    if(index===6&&/\b(contribution|contributions|merged|prs|ranking|pull requests)\b/.test(q))score+=70
    return {entry,score}
  }).sort((a,b)=>b.score-a.score)
  if(scored[0].score<10)return {text:'I could not find a reliable answer in the public portfolio. Try a specific project, technology or institution, or contact the developer directly.',links:[{label:'Contact',href:'/contact'}]}
  return scored[0].entry
}

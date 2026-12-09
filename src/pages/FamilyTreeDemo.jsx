import { useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FiUser } from 'react-icons/fi';
import PageIntro from '../components/PageIntro';
import DemoAside from '../components/DemoAside';
import { family, familyRelations } from '../lib/project-demos';

export default function FamilyTreeDemo() {
  const { t } = useTranslation();
  const copy = key => t('studio.tree.' + key);
  const [person, setPerson] = useState('lena');
  const profileRef = useRef(null);
  const selected = family.find(member => member.id === person);
  const relations = familyRelations(person);

  function showRelative(id) {
    setPerson(id);
    profileRef.current?.focus();
  }

  return (
    <>
      <PageIntro label={t('studio.demo.badge')} title={copy('title')} description={copy('description')} />
      <div className="shell demo-workspace">
        <section className="surface" aria-labelledby="family-heading">
          <div className="finance-top"><h2 id="family-heading">{copy('family')}</h2><span className="tag">{t('studio.work.fictional')}</span></div>
          <div className="family-map">
            {[1, 2, 3].map(generation => (
              <div className="family-generation" key={generation}>
                <h3>{copy('generations.' + generation)}</h3>
                <div className="family-branches">
                  {family.filter(member => member.generation === generation).map(member => (
                    <button className="button button-outline family-node" type="button" key={member.id} aria-pressed={member.id === person} onClick={() => setPerson(member.id)}>
                      <FiUser aria-hidden="true" /> {member.name}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
          <section className="family-profile" aria-labelledby="family-profile-name">
            <div aria-live="polite">
              <h3 id="family-profile-name" ref={profileRef} tabIndex={-1}>{selected.name}</h3>
              <p>{copy('bios.' + person)}</p>
            </div>
            <dl className="family-relations">
              {Object.entries(relations).map(([relation, people]) => (
                <div key={relation}><dt>{copy('relations.' + relation)}</dt>
                  <dd>{people.length ? people.map(member => (
                    <button className="button button-outline" type="button" key={member.id} onClick={() => showRelative(member.id)}>{member.name}</button>
                  )) : copy('notShown')}</dd>
                </div>
              ))}
            </dl>
          </section>
        </section>
        <DemoAside project="tree" service="customFeature" />
      </div>
    </>
  );
}

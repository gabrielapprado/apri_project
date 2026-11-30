import React, { useState, useRef } from 'react';
import { BookOpen , Building, UsersRound, Heart, CheckCircle2 } from 'lucide-react';
import Section from '../../ui/Section';
import SectionHeader from '../../ui/SectionHeader';
import Container from '../../ui/Container';
import IconCardGridSCONST from '../../ui/IconCardGridSCONST';
import styles from './Patronos.module.css';
import Footer from '../../layout/Footer';
import Reveal from '../../layout/Reveal';

export function Patronos() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [empresa, setEmpresa] = useState('');
  const [projeto, setProjeto] = useState('');
  const [mensagem, setMensagem] = useState('');

  const formRef = useRef<HTMLDivElement>(null);


  const projetosEducacionais = [
    'Folhetos Educativos sobre Patrimônio de Itu',
    'Maquetes 3D Interativas de Edifícios Históricos',
    'Palestras em Escolas sobre Educação Patrimonial',
    'Material Didático sobre Arquitetura Colonial',
    'Exposições Fotográficas do Patrimônio',
  ];

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !email || !projeto) {
      alert('Por favor, preencha seu nome, e-mail e selecione um projeto.');
      return;
    }
    alert(`Cadastro de patrono para ${nome} enviado com sucesso!`);
    setNome('');
    setEmail('');
    setEmpresa('');
    setProjeto('');
    setMensagem('');
  };

  const cardsConheceAPRI = [
    {
      icon: UsersRound,
      titulo: 'Educação Patrimonial',
      descricao: 'Promovemos o conhecimento sobre a importância histórica e arquitetônica do patrimônio de Itu.',
    },
    {
      icon: BookOpen,
      titulo: ' Restauração',
      descricao: 'Atuamos diretamente na recuperação e manutenção de edifícios históricos em risco.',
    },
    {
      icon: Building,
      titulo: 'Comunidade',
      descricao: 'Conectamos pessoas interessadas em preservar a memória cultural da cidade.',
    },
    {
        icon: Heart,  
        titulo: 'Impacto Cultural',
        descricao:'Fortalecemos a identidade local e promovemos o turismo cultural sustentável.',
    }
  ];

  return (
    <main>

      <Section tom="vermelho">
        <Container>
          <SectionHeader
            titulo="Seja Parte da História"
            descricao="Junte-se à APRI e contribua para a preservação do patrimônio histórico de Itu"
          />
        </Container>
      </Section>


      <Section tom="claro">
        <Reveal>
        <Container>
          <SectionHeader titulo="O que é a APRI?" />
          <p className={styles.introText}>
            A Associação Pró-Restauro de Itu (APRI) é uma organização sem fins lucrativos dedicada
            à preservação, restauração e valorização do patrimônio histórico de Itu. Trabalhamos
            para garantir que as futuras gerações possam conhecer e se conectar com a rica
            história da cidade através dos seus edifícios e monumentos históricos.
          </p>

        
        <IconCardGridSCONST items={cardsConheceAPRI} />

        </Container>
        </Reveal>
      </Section>

      <Section tom="terroso">
        <Reveal>
        <Container>
          <SectionHeader titulo ="Por que você deve participar?" />

              <div className={styles.beneficiosGrid}>
            <div className={styles.beneficioItem}>
              <CheckCircle2 size={24} className={styles.beneficioIcon} />
              <div className={styles.beneficioContent}>
                <h3>Preserve a memória cultural</h3>
                <p>
                  Cada edifício histórico conta uma história única sobre Itu. Ao se juntar à APRI,
                  você contribui para manter viva essa memória para as próximas gerações.
                </p>
              </div>
            </div>

            <div className={styles.beneficioItem}>
              <CheckCircle2 size={24} className={styles.beneficioIcon} />
              <div className={styles.beneficioContent}>
                <h3>Fortaleça a identidade local</h3>
                <p>
                  O patrimônio histórico é fundamental para a identidade de uma cidade. Sua
                  participação ajuda a valorizar e fortalecer o que torna Itu única.
                </p>
              </div>
            </div>

            <div className={styles.beneficioItem}>
              <CheckCircle2 size={24} className={styles.beneficioIcon} />
              <div className={styles.beneficioContent}>
                <h3>Impulsione o turismo cultural</h3>
                <p>
                  Cidades com patrimônio bem preservado atraem mais visitantes e geram
                  desenvolvimento econômico sustentável para toda a comunidade.
                </p>
              </div>
            </div>

            <div className={styles.beneficioItem}>
              <CheckCircle2 size={24} className={styles.beneficioIcon} />
              <div className={styles.beneficioContent}>
                <h3>Faça parte de uma comunidade</h3>
                <p>
                  Conecte-se com pessoas que compartilham o mesmo interesse em história,
                  arquitetura e preservação cultural.
                </p>
              </div>
            </div>
          </div>
        </Container>
        </Reveal>
      </Section>


      <Section tom="claro">
        <Reveal>
        <Container>
          <div className={styles.diferencaCard}>
            <h2 className={styles.diferencaTitle}>Faça a Diferença</h2>
            <p className={styles.diferencaText}>
              Sua participação é fundamental para preservar a história de Itu. Junte-se a nós e
              ajude a manter vivo o patrimônio cultural da cidade para as futuras gerações.
            </p>
            <button type="button" onClick={scrollToForm} className={styles.goldButton}>
              Quero ser patrono
            </button>
          </div>
        </Container>
        </Reveal>
      </Section>

      <Section tom="terroso">
        <Reveal>
        <Container>
          <div ref={formRef}>
            <SectionHeader titulo="Cadastre-se como Patrono" />

            <div className={styles.formCard}>
              <form onSubmit={handleSubmit} className={styles.form}>
                <div className={styles.rowTwoCols}>
                  <div className={styles.formGroup}>
                    <label className={styles.label}>Nome completo *</label>
                    <input
                      type="text"
                      placeholder="Seu nome"
                      className={styles.input}
                      value={nome}
                      onChange={(e) => setNome(e.target.value)}
                      required
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label className={styles.label}>E-mail *</label>
                    <input
                      type="email"
                      placeholder="email@exemplo.com"
                      className={styles.input}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Empresa / Organização (opcional)</label>
                  <input
                    type="text"
                    placeholder="Nome da empresa"
                    className={styles.input}
                    value={empresa}
                    onChange={(e) => setEmpresa(e.target.value)}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>
                    Projeto Educacional que deseja patrocinar *
                  </label>
                  <select
                    className={styles.select}
                    value={projeto}
                    onChange={(e) => setProjeto(e.target.value)}
                    required
                  >
                    <option value="">Selecione um projeto</option>
                    {projetosEducacionais.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Mensagem ou dúvidas</label>
                  <textarea
                    placeholder="Conte-nos mais sobre seu interesse..."
                    className={styles.textarea}
                    value={mensagem}
                    onChange={(e) => setMensagem(e.target.value)}
                  />
                </div>

                <button type="submit" className={styles.submitButton}>
                  Quero ser Patrono
                </button>

                <p className={styles.disclaimer}>
                  Seus dados são tratados com total sigilo. Não compartilhamos informações pessoais.
                </p>
              </form>
            </div>
          </div>
        </Container>
        </Reveal>
      </Section>
      <Footer/>
    </main>
  );
}

export default Patronos;
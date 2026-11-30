import React, { useState } from 'react';
import { Users, FileText, CheckCircle2, Download, DollarSign, Paperclip } from 'lucide-react';
import Section from '../../ui/Section';
import SectionHeader from '../../ui/SectionHeader';
import Container from '../../ui/Container';
import IconCardGridSCONST from '../../ui/IconCardGridSCONST';
import styles from './Associados.module.css';
import Footer from '../../layout/Footer';
import Reveal from '../../layout/Reveal';

export function Associados() {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [arquivo, setArquivo] = useState<File | null>(null);

  const cardsBeneficios = [
    {
      icon: Users,
      titulo: 'Participe',
      descricao: 'Acompanhe assembleias e atividades institucionais',
    },
    {
      icon: FileText,
      titulo: 'Contribua',
      descricao: 'Apoie projetos de preservação cultural e educação patrimonial',
    },
    {
      icon: CheckCircle2,
      titulo: 'Fortaleça',
      descricao: 'Ajude a valorizar a identidade e memória de Itu',
    },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setArquivo(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !email || !arquivo) {
      alert('Por favor, preencha os campos obrigatórios e anexe a ficha.');
      return;
    }
    alert(`Solicitação de ${nome} enviada com sucesso!`);
    setNome('');
    setEmail('');
    setMensagem('');
    setArquivo(null);
  };

  return (
    <main>
      
      <Section tom="vermelho">
        <Container>
          <SectionHeader
            titulo="Seja Associado da APRI"
            descricao="Faça parte da comunidade que valoriza a preservação do patrimônio histórico, artístico e cultural de Itu."
          />
        </Container>
      </Section>

     
      <Section tom="claro">
        <Reveal>
        <Container>
          <SectionHeader titulo="O que é ser Associado" />
          <div className={styles.introText}>
            <p>
              A APRI é uma associação civil aberta à participação de pessoas interessadas na
              preservação do patrimônio histórico, artístico e cultural de Itu.
            </p>
            <p>
              Ao se associar, você passa a integrar uma iniciativa voltada à valorização da
              memória, ao fortalecimento da identidade local e ao apoio a projetos de preservação
              cultural.
            </p>
            <p>
              A associação é voluntária e sem fins lucrativos. Os associados participam das
              atividades institucionais e acompanham os projetos desenvolvidos pela APRI.
            </p>
          </div>

          <IconCardGridSCONST items={cardsBeneficios} />
        </Container>
        </Reveal>
      </Section>

      
      <Section tom="terroso">
        <Reveal>
        <Container>
          <SectionHeader titulo="Como se Associar" />

          <div className={styles.cardsWrapper}>
            
            <div className={styles.infoCard}>
              <h3 className={styles.cardTitle}>Processo de Associação</h3>
              <ol className={styles.stepList}>
                <li className={styles.stepItem}>
                  <span className={styles.stepNumber}>1</span>
                  <span>
                    O pedido de associação à APRI ocorre por meio de{' '}
                    <strong>solicitação formal</strong>, conforme os critérios e procedimentos
                    estabelecidos em seu Estatuto Social.
                  </span>
                </li>
                <li className={styles.stepItem}>
                  <span className={styles.stepNumber}>2</span>
                  <span>
                    As solicitações recebidas são submetidas à apreciação da{' '}
                    <strong>Assembleia Geral</strong>, responsável pela deliberação sobre a
                    admissão de novos associados.
                  </span>
                </li>
                <li className={styles.stepItem}>
                  <span className={styles.stepNumber}>3</span>
                  <span>
                    Antes de solicitar sua associação, é{' '}
                    <strong>indispensável a leitura do Estatuto Social da APRI</strong>.
                  </span>
                </li>
              </ol>

              <div className={styles.centerButton}>
                <a href="/estatuto.pdf" download className={styles.goldButton}>
                  <Download size={18} />
                  Baixar Estatuto Social
                </a>
              </div>
            </div>

            
            <div className={styles.infoCard}>
              <h3 className={styles.cardTitle}>
                <DollarSign size={24} className={styles.cardIcon} />
                Contribuição Financeira
              </h3>
              <p className={styles.contribuicaoText}>
                Existe uma contribuição financeira que deverá ser efetuada pelo associado. Ela é{' '}
                <strong>semestral</strong> e deverá ser integralizada até o mês de{' '}
                <strong>maio (1ª parcela)</strong> e de <strong>novembro (2ª parcela)</strong>.
              </p>

              <div className={styles.valorBox}>
                <p className={styles.valorLabel}>Valor de cada parcela em 2026:</p>
                <p className={styles.valorDestaque}>R$ 60,00</p>
                <p className={styles.valorExtenso}>(sessenta reais)</p>
              </div>
            </div>
          </div>
        </Container>
        </Reveal>
      </Section>

     
      <Section tom="claro">
        <Reveal>
        <Container>
          <SectionHeader titulo="Solicite sua Associação" />

          <div className={styles.soliciteWrapper}>
            {/* Card de Instruções */}
            <div className={styles.infoCard}>
              <p>Para solicitar sua associação:</p>
              <ul className={styles.instrucoesList}>
                <li>
                  Faça o download da <strong>Ficha de Inscrição para Associado Efetivo</strong>
                </li>
                <li>Preencha todos os campos solicitados</li>
                <li>
                  Anexe o documento no formulário abaixo ou envie diretamente para{' '}
                  <strong>contato@apri.org.br</strong>
                </li>
              </ul>

              <a href="/ficha-inscricao.pdf" download className={styles.goldButton}>
                <Download size={18} />
                Baixar Ficha de Inscrição
              </a>
            </div>

            
            <div className={styles.infoCard}>
              <form onSubmit={handleSubmit} className={styles.form}>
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

                <div className={styles.formGroup}>
                  <label className={styles.label}>Mensagem (opcional)</label>
                  <textarea
                    placeholder="Conte-nos um pouco sobre seu interesse..."
                    className={styles.textarea}
                    value={mensagem}
                    onChange={(e) => setMensagem(e.target.value)}
                  />
                </div>

                <div className={styles.formGroup}>
                  <label className={styles.label}>Anexar Ficha de Inscrição *</label>
                  <label className={styles.fileUploadBox}>
                    <Paperclip size={18} color="#9e2a2b" />
                    <span>{arquivo ? arquivo.name : 'Clique para anexar arquivo'}</span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className={styles.hiddenInput}
                    />
                  </label>
                  <span className={styles.fileHint}>Formatos aceitos: PDF, DOC, DOCX</span>
                </div>

                <button type="submit" className={styles.submitButton}>
                  Enviar Solicitação
                </button>

                <p className={styles.disclaimer}>
                  A ficha contém declaração expressa de ciência e concordância com o Estatuto
                  Social da APRI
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

export default Associados;
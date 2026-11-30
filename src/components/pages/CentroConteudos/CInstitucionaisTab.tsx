import Section from "../../ui/Section"
import Container from "../../ui/Container"
import SectionHeader from "../../ui/SectionHeader"
import styles from "./CInstitucionaisTab.module.css"
import { linksExternos } from "../../../data/linksExternos"
import { CiShare1 } from "react-icons/ci";
import { institucionais } from "../../../data/conteudosInstitucionais"
import { IoLockClosedOutline, IoClose } from "react-icons/io5";
import { useState } from "react"
import { Link } from "react-router-dom"
import LinkButton from "../../ui/LinkButton"
import Reveal from "../../layout/Reveal"
import { useAuth } from "../../../context/AuthProvider"


function CInstitucionaisTab(){

    const { estaLogado } = useAuth()
    const ehAssociado = estaLogado // admin também enxerga o conteúdo

    const [modalAberta, setModalAberta] = useState(false);

    return(
        <div>
        <Section tom="claro">
            <Reveal>
            <Container>
                <SectionHeader titulo="Publicações e Documentos Oficiais" descricao="Artigos técnicos, livros, relatórios e materiais produzidos pela APRI"
                linha={false} />

                <div className={styles.gridInsticucional}>
                    {institucionais.map((c) => (
                        <div
                            key={c.id}
                            className={styles.card}
                            onClick={() => {
                                if (!ehAssociado) {
                                    setModalAberta(true);
                                    return
                                }
                                // Associado logado: aqui entra a ação de abrir/baixar o conteúdo
                                console.log("Abrir conteúdo:", c.titulo)
                            }}
                        >
                            <div className={styles.top}>
                                <div className={styles.info}>

                                    {!ehAssociado && (
                                        <span className={styles.selo}>
                                            <IoLockClosedOutline className={styles.cadeado} />
                                            Associados
                                        </span>
                                    )}

                                    <p className={styles.data}>{c.data}</p>
                                </div>

                                <span className={styles.selo}>
                                    {c.tipo}
                                </span>
                            </div>

                            <h3 className={styles.titulo}>{c.titulo}</h3>
                            <p>{c.desc}</p>
                        </div>
                    ))}
                </div>


                {modalAberta && !ehAssociado && (
                    <div
                        className={styles.overlay}
                        onClick={() => setModalAberta(false)}
                    >
                        <div
                            className={styles.modal}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                className={styles.fechar}
                                onClick={() => setModalAberta(false)}
                                aria-label="Fechar janela"
                            >
                                <IoClose />
                            </button>


                            <div className={styles.lockModal}>
                                <IoLockClosedOutline className={styles.iconeModal} />
                            </div>

                            <h2>Conteúdo exclusivo para associados</h2>

                            <p>
                                Este material faz parte do acervo restrito da APRI,
                                disponível para nossos associados.
                            </p>

                            <LinkButton text="Fazer login" to="/entrar" cor="dourado"/>

                            <Link
                                className={styles.linkAssociar}
                                to="/comoparticipar"
                            >
                                Ainda não é associado? Saiba como se associar
                            </Link>
                        </div>
                    </div>
                )}

            </Container>
            </Reveal>
        </Section>

        <Section tom="terroso">
            <Reveal>
            <Container>
                <SectionHeader titulo="Links Institucionais" descricao="Órgãos e programas de apoio ao patrimônio cultural" linha={false}/>
                <div className={styles.gridLink}>
                    {linksExternos.map((link)=>(
                        <a key={link.id} href={link.url} target="_blank" rel="noreferrer" className={styles.cardLink}>
                            <div className={styles.top}>
                                <h3>{link.titulo}</h3>
                                <CiShare1 />
                            </div>
                            <p>{link.desc}</p>
                        </a>
                    ))}
                </div>
            </Container>
            </Reveal>
        </Section>
        </div>
    )
}
export default CInstitucionaisTab
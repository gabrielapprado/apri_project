
import Section from "../../ui/Section"
import Container from "../../ui/Container"
import SectionHeader from "../../ui/SectionHeader"
import styles from "./CInstitucionaisTab.module.css"
import { linksExternos } from "../../../data/linksExternos"
import { CiShare1 } from "react-icons/ci"
import { institucionais, type Institucionais } from "../../../data/conteudosInstitucionais"
import { IoLockClosedOutline, IoClose } from "react-icons/io5"
import { useState } from "react"
import { Link } from "react-router-dom"
import LinkButton from "../../ui/LinkButton"
import Reveal from "../../layout/Reveal"
import { useAuth } from "../../../context/AuthProvider"

function CInstitucionaisTab() {

    const { estaLogado } = useAuth()
    const ehAssociado = estaLogado

    const [modalAberta, setModalAberta] = useState(false)
    const [conteudoSelecionado, setConteudoSelecionado] = useState<Institucionais | null>(null)

    const fecharModal = () => {
        setModalAberta(false)
        setConteudoSelecionado(null)
    }

    return (
        <div>
            <Section tom="claro">
                <Reveal>
                    <Container>
                        <SectionHeader
                            titulo="Publicações e Documentos Oficiais"
                            descricao="Artigos técnicos, livros, relatórios e materiais produzidos pela APRI"
                            linha={false}
                        />

                        <div className={styles.gridInsticucional}>
                            {institucionais.map((c) => (
                                <div
                                    key={c.id}
                                    className={styles.card}
                                    onClick={() => {
                                        if (!ehAssociado) {
                                            setModalAberta(true)
                                            return
                                        }

                                        setConteudoSelecionado(c)
                                        setModalAberta(true)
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

                        {modalAberta && (
                            <div
                                className={styles.overlay}
                                onClick={fecharModal}
                            >
                                <div
                                    className={styles.modal}
                                    onClick={(e) => e.stopPropagation()}
                                >
                                    <button
                                        className={styles.fechar}
                                        onClick={fecharModal}
                                        aria-label="Fechar janela"
                                    >
                                        <IoClose />
                                    </button>

                                    {!ehAssociado ? (
                                        <>
                                            <div className={styles.lockModal}>
                                                <IoLockClosedOutline className={styles.iconeModal} />
                                            </div>

                                            <h2>Conteúdo exclusivo para associados</h2>

                                            <p>
                                                Este material faz parte do acervo restrito da APRI,
                                                disponível para nossos associados.
                                            </p>

                                            <LinkButton
                                                text="Fazer login"
                                                to="/entrar"
                                                cor="dourado"
                                            />

                                            <Link
                                                className={styles.linkAssociar}
                                                to="/comoparticipar"
                                            >
                                                Ainda não é associado? Saiba como se associar
                                            </Link>
                                        </>
                                    ) : (
                                        conteudoSelecionado && (
                                            <div className={styles.detalhesConteudo}>

                                                <span className={styles.tipoConteudo}>
                                                    {conteudoSelecionado.tipo}
                                                </span>

                                                <h2 className={styles.tituloModal}>
                                                    {conteudoSelecionado.titulo}
                                                </h2>

                                                <p className={styles.dataModal}>
                                                    {conteudoSelecionado.data}
                                                </p>

                                                <div className={styles.divisorModal}></div>

                                                <div className={styles.sobreConteudo}>
                                                    <h3>Sobre o material</h3>
                                                    <p>{conteudoSelecionado.desc}</p>
                                                </div>

                                                <div className={styles.areaDownload}>
                                                    <button
                                                        className={styles.botaoDownload}
                                                        type="button"
                                                    >
                                                        Baixar Conteúdo
                                                    </button>
                                                </div>

                                            </div>
                                        )
                                    )}
                                </div>
                            </div>
                        )}

                    </Container>
                </Reveal>
            </Section>

            <Section tom="terroso">
                <Reveal>
                    <Container>
                        <SectionHeader
                            titulo="Links Institucionais"
                            descricao="Órgãos e programas de apoio ao patrimônio cultural"
                            linha={false}
                        />

                        <div className={styles.gridLink}>
                            {linksExternos.map((link) => (
                                <a
                                    key={link.id}
                                    href={link.url}
                                    target="_blank"
                                    rel="noreferrer"
                                    className={styles.cardLink}
                                >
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

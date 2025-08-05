const agenda = {
  contatti: [
    { nome: "Luca", telefono: "333-1234567" },
    { nome: "Maria", telefono: "339-7654321" }
  ],

  mostraTuttiContatti() {
    console.log("📒 Lista contatti:");
    this.contatti.forEach((contatto, index) => {
      console.log(`${index + 1}. ${contatto.nome} - ${contatto.telefono}`);
    });
  },

  mostraContatto(nome) {
    const contatto = this.contatti.find(c => c.nome.toLowerCase() === nome.toLowerCase());
    if (contatto) {
      console.log(`🔍 Contatto trovato: ${contatto.nome} - ${contatto.telefono}`);
    } else {
      console.log(`❌ Contatto "${nome}" non trovato.`);
    }
  },

  aggiungiContatto(nome, telefono) {
    const esiste = this.contatti.some(c => c.nome.toLowerCase() === nome.toLowerCase());
    if (esiste) {
      console.log(`⚠️ Il contatto "${nome}" esiste già.`);
    } else {
      this.contatti.push({ nome, telefono });
      console.log(`✅ Contatto "${nome}" aggiunto con successo.`);
    }
  },

  eliminaContatto(nome) {
    const indice = this.contatti.findIndex(c => c.nome.toLowerCase() === nome.toLowerCase());
    if (indice !== -1) {
      const rimosso = this.contatti.splice(indice, 1)[0];
      console.log(`🗑️ Contatto "${rimosso.nome}" eliminato.`);
    } else {
      console.log(`❌ Contatto "${nome}" non trovato.`);
    }
  },

  modificaContatto(nome, nuovoNome, nuovoTelefono) {
    const contatto = this.contatti.find(c => c.nome.toLowerCase() === nome.toLowerCase());
    if (contatto) {
      contatto.nome = nuovoNome || contatto.nome;
      contatto.telefono = nuovoTelefono || contatto.telefono;
      console.log(`✏️ Contatto aggiornato: ${contatto.nome} - ${contatto.telefono}`);
    } else {
      console.log(`❌ Contatto "${nome}" non trovato.`);
    }
  }
};


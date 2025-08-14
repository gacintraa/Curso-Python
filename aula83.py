# Emapcotamento e desempacotamento de dict

a, b = 1, 2
a, b = b, a
print(a, b)

pessoa = {
    'nome': ['Ga', 'Gu'],
    'sobrenome': 'Cintra'
}

a, b = pessoa
print(a, b) # pega somente as chaves

a, b = pessoa.values() # Assim, pega os valores
print(a, b)

a, b = pessoa.items() # retorna tupla com chave e valores
print(a, b)

(a1, a2), (b1, b2) = pessoa.items() # um jeito de salvar os valores de chave e valores 
print(a1, a2)
print(b1, b2)

# Visualizando a mesma coisa que o anterior 
for chave, valor in pessoa.items():
    print(chave, valor) 

print()
print()

dados_pessoa = {
    'idade': 16,
    'altura': 1.6
}

# juntando os dois dict

pessoas_completa = {**pessoa} # vai pegar todos os valores de pessoa 
print(pessoas_completa)

pessoas_completa = {**pessoa, 'teste': 1}
print(pessoas_completa)

pessoas_completa = {**pessoa, **dados_pessoa}
print(pessoas_completa)

print()
print()

# Aplicando em uma funcao, pelo o que entendi kwargs desempacota em dict

def mostra_argumentos_nomeados(*args, **kwargs):

    print('Nao Nomeado:', args) # Argumentos nao nomeados vao para args

    for chave, valor in kwargs.items():
        print(chave, valor)

mostra_argumentos_nomeados(2, 3, nome='Joana', qlq = 123)
mostra_argumentos_nomeados(**pessoas_completa) # assim tb funciona
print()
print()


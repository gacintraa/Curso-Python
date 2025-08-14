'''
Hiher Order Functions
Funcoes de primeira classe

Higher Order Functions - Funções que podem receber e/ou retornar outras funções

First-Class Functions - Funções que são tratadas como outros tipos de dados comuns (strings, inteiros, etc...)
'''
# As funcoes podem ser tratadas como qualquer outro tipo de dado

def saudacao(msg):
    return msg

v = saudacao('Bom dia')
# print(saudacao('Bom dia'))
print(v)

saudacao_ex = saudacao # A saudacao_2 é atribuida a mesma funcao

v2 = saudacao_ex('Bom dia') 

def executa(funcao, *args): # uma funcao que executa funcao
    return funcao(*args) #retorna a funcao executada

v3 = executa(saudacao, 'Bom dia') # gera um erro 
print(v3)

def saudacao2(msg, nome):
    return f'{msg}, {nome}!'

v4 = executa(saudacao2, 'Bom dia', 'Gabriel')
print(v4)

print(
    executa(saudacao2, 'Bom dia', 'Gabriel')
)

print(
    executa(saudacao2, 'Bom dia', 'Gustavo')
)
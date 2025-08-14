'''
Closure e funces que retornam outras funcoes
'''

# def criar_saudacao(saudacao, nome):
#     def saudar():
#         return f'{saudacao}, {nome}!'
    
#     return saudar 

# s1 = criar_saudacao('Bom dia', 'Gabriel') # estamos salvando a funcao saudar() com f'{Bom dia} e {Gabriel}'
# s2 = criar_saudacao('Boa noite', 'Gabriel') 
# print(s1()) # isso se chama closure
# print(s2())

def criar_saudacao(saudacao):
    def saudar(nome):
        return f'{saudacao}, {nome}!'
    return saudar 

falar_bom_dia = criar_saudacao('Bom dia') 
falar_boa_noite = criar_saudacao('Boa noite') 
print(falar_bom_dia('Gabriel')) 
print(falar_boa_noite('Gabriel'))

for nome in ('Ga', 'Gu', 'Sil'):
    print(falar_bom_dia(nome))
    print(falar_boa_noite(nome))
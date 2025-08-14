'''
Escopo de funcoes em python
Escopo significa o local onde aquele codigo pode atingir.
Existe o escopo global e local
O escopo global e o escopo onde todo o codigo e alcancavel. 
O escopo local e o escopo onde apenas nomes do mesmo local
podem ser alcancados. 
'''

# Podemos fazer o codigo mudar a ordem que roda o codigo

def escopo():
    x = 1
    print(x)

# print(x) # Erro pois o c nao esta definido fora da funcao, o x dentro nao tem nada a ver com x fora

escopo()

y = 1

def escopo2():
    def outra_funcao():
        z = 2 # esse z so vale dentro dessa funcao
        print(y + z)
    outra_funcao()
    print(y) 

escopo2() # assim da certo pq o y foi definido antes da funcao

# Podemos acessar variaveis dos escopos acima mas nao dos internos

a = 1

def escopo3():
    a = 10 # Ele sempre leva em consideracao a ultima variavel a ser escrita

    def outra_funcao():
        b = 2
        print(a + b)

    outra_funcao()
    print(a) 

print(f'{a=}')
escopo3() 
print(f'{a=}')

# Se a variavel com o mesmo nome nao for utilizada, ele sempre vai pegar o do ultimo x

f = 3

def escopo4():
    global f # ao utilizar isso estamos alterando, nesse escopo, diretamente o f de fora 
    f = 10

    def outra_funcao():
        f = 11
        g = 2
        print(f, g)

    outra_funcao()
    print(f) 

print(f'{f=}')
escopo4()
print(f'{f=}')
